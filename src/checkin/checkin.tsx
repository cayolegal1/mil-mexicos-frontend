import React, { useState, useEffect } from "react";
import styles from "./checkin.module.scss";
import {
  checkIcon,
  chevronBottom,
  chevronTop,
  closeLight,
  infoIcon,
  presentIcon,
  shareIcon,
  uploadCloud,
} from "@/constants/SVG";
import Head from "./components/head";
import classNames from "classnames";
import { CustomButton } from "@/components/custom-button/custom-button";
import FadeIn from "@/constants/FadeIn";
import { AnimatePresence } from "framer-motion";
import { Modal } from "@/components/modal/modal";
import Share from "@/components/share/share";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiService } from "../services/api";
import type { Challenge } from "../types";

const Checkin = () => {
  const [openItems, setOpenItems] = useState({ 1: true });
  const [selectedTransport, setSelectedTransport] = useState(null);
  const [showTop, setShowTop] = useState(true);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gpsVerified, setGpsVerified] = useState(false);
  const [gpsVerifying, setGpsVerifying] = useState(false);
  const [userLocation, setUserLocation] = useState<{latitude: number; longitude: number} | null>(null);
  const isReadyToSubmit = uploadedFile && selectedTransport;
  const [modal, setModal] = useState<string | null>(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const challengeId = searchParams.get('challengeId');

  // Fetch challenge data
  useEffect(() => {
    const fetchChallenge = async () => {
      if (!challengeId) {
        setError('No challenge ID provided');
        setLoading(false);
        return;
      }

      try {
        const data = await apiService.getChallengeById(parseInt(challengeId));
        setChallenge(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load challenge');
      } finally {
        setLoading(false);
      }
    };

    fetchChallenge();
  }, [challengeId]);

  const toggleItem = (i) =>
    setOpenItems((prev) => ({ ...prev, [i]: !prev[i] }));
  const closeItem = (i) => setOpenItems((prev) => ({ ...prev, [i]: false }));

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    } else {
      setUploadedFile(null);
    }
  };
  const goToNext = (current) => {
    setOpenItems((prev) => ({
      ...prev,
      [current]: false,
      [current + 1]: true,
    }));
  };

  const handleApproveWithGPS = async () => {
    if (!challenge || !challengeId) {
      alert('No se pudo cargar el challenge');
      return;
    }

    setGpsVerifying(true);

    try {
      // Obtener ubicación del usuario
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      // Validar ubicación con el backend
      const validation = await apiService.validateLocation({
        challengeId: parseInt(challengeId),
        latitude,
        longitude,
      });

      if (validation.isValid) {
        setGpsVerified(true);
        setUserLocation({ latitude, longitude });
        alert(
          `✅ Ubicación verificada!\n\n` +
          `Estás a ${validation.distance}m de ${validation.locationName || validation.challengeName}.\n` +
          `(Radio permitido: ${validation.requiredRadius}m)`
        );
      } else {
        alert(
          `❌ Ubicación no válida\n\n` +
          `Estás a ${validation.distance}m de ${validation.locationName || validation.challengeName}.\n` +
          `Necesitas estar dentro de ${validation.requiredRadius}m para hacer check-in.\n\n` +
          `Por favor, acércate más al lugar.`
        );
      }
    } catch (error: any) {
      console.error('GPS error:', error);
      
      if (error.code === 1) {
        alert('❌ Permisos de ubicación denegados.\n\nNecesitas permitir el acceso a tu ubicación para verificar tu posición.');
      } else if (error.code === 2) {
        alert('❌ No se pudo obtener tu ubicación.\n\nIntenta de nuevo o verifica tu señal GPS.');
      } else if (error.code === 3) {
        alert('❌ La solicitud de ubicación tardó demasiado.\n\nIntenta de nuevo.');
      } else {
        alert(error.message || 'Error al verificar ubicación. Intenta de nuevo.');
      }
    } finally {
      setGpsVerifying(false);
    }
  };

  const handleSubmitCheckin = async () => {
    if (!challengeId || !user) {
      alert('Missing challenge ID or user');
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = null;
      let isAutoApproved = false;
      let approvalConfidence = 0;
      
      // Upload file with auto-approval if provided
      if (uploadedFile) {
        const uploadResponse = await apiService.uploadCheckinPhoto(uploadedFile);
        imageUrl = uploadResponse.url;
        isAutoApproved = uploadResponse.isAutoApproved;
        approvalConfidence = uploadResponse.confidence;
      }

      // Use validated location if available, otherwise try to get it
      let latitude: number | undefined = undefined;
      let longitude: number | undefined = undefined;
      
      if (userLocation) {
        // Use already validated location
        latitude = userLocation.latitude;
        longitude = userLocation.longitude;
      } else if (navigator.geolocation) {
        // Try to get location if not validated yet
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0,
            });
          });
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
        } catch (error: any) {
          console.warn('Could not get location:', error);
          // Continue without location - it's optional
        }
      }

      // Create checkin with auto-approval data
      await apiService.createCheckinWithImage({
        challengeId: parseInt(challengeId),
        latitude,
        longitude,
        notes: notes || undefined,
        image: imageUrl || undefined,
        transportMode: selectedTransport || undefined,
        isAutoApproved,
        approvalConfidence,
      });
      
      // Show success message
      if (isAutoApproved) {
        alert(`✅ ¡Check-in completado! Has ganado ${challenge?.xpReward || 0} XP. (Auto-aprobado con ${approvalConfidence}% de confianza)`);
      } else if (imageUrl) {
        alert('📸 Check-in enviado! Tu foto está pendiente de aprobación.');
      } else {
        alert('✅ ¡Check-in completado!');
      }
      
      // Navigate to feed or challenges
      navigate('/app/feed');
    } catch (error: any) {
      console.error('Check-in failed:', error);
      alert(error.message || 'Error al crear el check-in. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };
  // Handle loading and error states
  if (loading) {
    return (
      <>
        <Head />
        <div className={styles["checkin"]}>
          <div className={styles["checkin__title"]}>
            <h4>Cargando...</h4>
            <p>Obteniendo información del challenge...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !challenge) {
    return (
      <>
        <Head />
        <div className={styles["checkin"]}>
          <div className={styles["checkin__title"]}>
            <h4>Error</h4>
            <p>{error || 'No se pudo cargar el challenge.'}</p>
            <CustomButton
              title="Volver"
              styleType="uniq"
              onClick={() => navigate('/app/challenges')}
            />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head />
      <div className={styles["checkin"]}>
        {showTop && (
          <div className={styles["checkinTop"]}>
            {presentIcon}
            <p>
              <span>
                Earn by inviting other users! Get a referral bonus when they
                join Milmexico via your link.
              </span>
              <a href="#"> Learn more →</a>
            </p>
            <div
              className={styles["checkinTop__close"]}
              onClick={() => setShowTop(false)}
            >
              {closeLight}
            </div>
          </div>
        )}

        <div className={styles["road"]}>
          <div className={classNames(styles["roadItem"], styles["active"])}>
            <span></span>
            <p>Arrive at Location</p>
          </div>
          <div className={styles["roadItem"]}>
            <span></span>
            <p>Upload Proof</p>
          </div>
          <div className={styles["roadItem"]}>
            <span></span>
            <p>Review & Complete</p>
          </div>
        </div>
        <div className={styles["checkin__col"]}>
          <div className={styles["checkin__title"]}>
            <h4>Check-in: {challenge.title}</h4>
            <p>
              {challenge.description}
            </p>
          </div>

          {/* ITEM 1 */}
          <div className={styles["item"]}>
            <div
              className={classNames(
                styles["item__head"],
                openItems[1] && styles["open"]
              )}
              onClick={() => toggleItem(1)}
            >
              <span></span>
              <h5>Location verification at {challenge.location?.name || challenge.title}</h5>
              {chevronBottom}
            </div>
            {openItems[1] && (
              <FadeIn className={styles["item__body"]}>
                <div className={styles["location"]}>
                  <div className={styles["location__title"]}>
                    <h6>Location</h6>
                    <h6>Evidence</h6>
                  </div>
                  <div className={styles["location__content"]}>
                    <div className={styles["location__info"]}>
                      <div className={styles["location__info-row"]}>
                        <span>
                          {challenge.isGeolocated ? 'GPS Required' : 'Manual Check-in'} {infoIcon}
                        </span>
                      </div>
                      <h6>{challenge.location?.name || challenge.title}</h6>
                      <p>{challenge.location?.city || ''}{challenge.location?.state ? `, ${challenge.location.state}` : ''}, Mexico</p>
                    </div>
                    <button 
                      type="button"
                      onClick={handleApproveWithGPS}
                      disabled={gpsVerifying || gpsVerified}
                      style={{
                        opacity: gpsVerified ? 0.6 : 1,
                        cursor: gpsVerifying ? 'wait' : gpsVerified ? 'default' : 'pointer'
                      }}
                    >
                      {gpsVerifying ? 'Verificando...' : gpsVerified ? '✓ Verificado' : 'Approve with GPS'}
                    </button>
                  </div>
                </div>
                <div className={styles["item__bottom"]}>
                  <CustomButton
                    title="Next"
                    styleType="uniqDark"
                    onClick={() => goToNext(1)}
                    disabled={challenge.isGeolocated && !gpsVerified}
                  />
                  {challenge.isGeolocated && !gpsVerified && (
                    <p style={{ color: '#ff6b6b', marginTop: '10px', fontSize: '14px' }}>
                      ⚠️ Debes verificar tu ubicación con GPS antes de continuar
                    </p>
                  )}
                </div>
              </FadeIn>
            )}
          </div>

          {/* ITEM 2 */}
          <div className={styles["item"]}>
            <div
              className={classNames(
                styles["item__head"],
                openItems[2] && styles["open"]
              )}
              onClick={() => toggleItem(2)}
            >
              <span></span>
              <h5>Upload Your Photo</h5>
              {chevronBottom}
            </div>
            {openItems[2] && (
              <FadeIn className={styles["item__body"]}>
                <div className={styles["upload"]}>
                  <div className={styles["upload__title"]}>
                    <h6>Capture your moment at {challenge.title}</h6>
                    <p>
                      Sube una foto que demuestre tu visita. Las fotos tomadas con cámara se auto-aprueban automáticamente.
                    </p>
                  </div>
                  <div className={styles["uploadMain"]}>
                    <div className={styles["uploadMain__icon"]}>
                      {uploadCloud}
                    </div>
                    <p>PNG, JPG or PDF, smaller than 15MB</p>
                    <h6>
                      Drag and Drop your file here or <span>Browse file</span>
                    </h6>
                    <input type="file" onChange={handleFileChange} />
                  </div>
                  <div className={styles["upload__foot"]}>
                    <CustomButton
                      title="Take Photo"
                      styleType="uniq"
                      onClick={() => {}}
                      size={"sm"}
                    />
                  </div>
                </div>
                <div className={styles["item__foot"]}>
                  <div
                    className={styles["item__close"]}
                    onClick={() => closeItem(2)}
                  >
                    {chevronTop}
                  </div>
                  <CustomButton
                    title="Next"
                    styleType="uniqDark"
                    disabled={!uploadedFile}
                    onClick={() => goToNext(2)}
                  />
                </div>
              </FadeIn>
            )}
          </div>

          {/* ITEM 3 */}
          <div className={styles["item"]}>
            <div
              className={classNames(
                styles["item__head"],
                openItems[3] && styles["open"]
              )}
              onClick={() => toggleItem(3)}
            >
              <span></span>
              <h5>Choose your transport</h5>
              {chevronBottom}
            </div>
            {openItems[3] && (
              <FadeIn className={styles["item__body"]}>
                <div className={styles["transport"]}>
                  {[
                    { id: "car", label: "Car", emoji: "🚗" },
                    { id: "bicycle", label: "Bicycle", emoji: "🚲" },
                    { id: "taxi", label: "Taxi/Uber", emoji: "🚕" },
                    { id: "walking", label: "Walking", emoji: "🚶" },
                    { id: "bus", label: "Public Bus", emoji: "🚌" },
                  ].map((t) => (
                    <div
                      key={t.id}
                      className={classNames(
                        styles["transportItem"],
                        selectedTransport === t.id && styles["selected"]
                      )}
                      onClick={() => setSelectedTransport(t.id)}
                    >
                      <h4>{t.emoji}</h4>
                      <p>{t.label}</p>
                    </div>
                  ))}
                </div>
                <div className={styles["item__foot"]}>
                  <div
                    className={styles["item__close"]}
                    onClick={() => closeItem(3)}
                  >
                    {chevronTop}
                  </div>
                  <CustomButton
                    title="Next"
                    styleType="uniqDark"
                    disabled={!selectedTransport}
                    onClick={() => goToNext(3)}
                  />
                </div>
              </FadeIn>
            )}
          </div>

          {/* ITEM 4 */}
          <div className={styles["item"]}>
            <div
              className={classNames(
                styles["item__head"],
                openItems[4] && styles["open"]
              )}
              onClick={() => toggleItem(4)}
            >
              <span></span>
              <h5>Share Your Experience (Optional)</h5>
              {chevronBottom}
            </div>
            {openItems[4] && (
              <FadeIn className={styles["item__body"]}>
                <div className={styles["share"]}>
                  <div className={styles["shareMessage"]}>
                    <h6>Share Your Experience (Optional)</h6>
                    <div className={styles["shareMessage__text"]}>
                      <textarea
                        name="notes"
                        id="notes"
                        placeholder={`Cuéntanos sobre tu experiencia en ${challenge.title}... ¿Qué te pareció? ¿Algún consejo para futuros visitantes?`}
                        rows={5}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                  <div className={styles["shareReview"]}>
                    <span>ℹ️</span>
                    <p>
                      <b>Review Process:</b>
                      Your check-in will be automatically verified using GPS
                      location and photo analysis. If additional review is
                      needed, our team will review within 24 hours. You'll be
                      notified once approved and XP will be added to your
                      account.
                    </p>
                  </div>
                  <div className={styles["shareSubmit"]}>
                    <div className={styles["shareSubmit__head"]}>
                      <h5>Ready to Submit?</h5>
                      <div className={styles["shareSubmit__xp"]}>
                        <span>⭐</span>
                        +{challenge.xpReward} XP
                      </div>
                    </div>
                    <ul>
                      <li className={challenge.isGeolocated ? styles["active"] : ""}>
                        <span>{challenge.isGeolocated ? "✓" : "○"}</span>
                        <p>{challenge.isGeolocated ? 'GPS location will be verified' : 'Manual check-in'}</p>
                      </li>
                      <li className={uploadedFile ? styles["active"] : ""}>
                        <span>{uploadedFile ? "✓" : "○"}</span>
                        <p>Photo uploaded</p>
                      </li>
                      <li className={selectedTransport ? styles["active"] : ""}>
                        <span>{selectedTransport ? "✓" : "○"}</span>
                        <p>Transportation method selected</p>
                      </li>
                    </ul>
                    <div className={styles["shareSubmit__foot"]}>
                      <CustomButton
                        title={isSubmitting ? "Submitting..." : "Submit Check-in"}
                        styleType="uniqDark"
                        disabled={!isReadyToSubmit || isSubmitting}
                        icon={checkIcon}
                        iconPos={"left"}
                        onClick={handleSubmitCheckin}
                      />
                    </div>
                  </div>
                </div>

                <div className={styles["itemReview"]}></div>
              </FadeIn>
            )}
          </div>

          <div className={styles["content"]}>
            <div className={styles["contentRow"]}>
              <div className={styles["contentRow__content"]}>
                <h6>Make this check-in public</h6>
                <p>Share with the MilMexicos community</p>
              </div>
              <div className={styles["toggle"]}>
                <input type="checkbox" defaultChecked />
                <span></span>
              </div>
            </div>
            <div className={styles["contentRow"]}>
              <div className={styles["contentRow__content"]}>
                <h6>Share on social media</h6>
                <p>Share your check-in with friends</p>
              </div>
              <div className={styles["contentRow__button"]}>
                <CustomButton
                  title="Share"
                  styleType="uniq"
                  icon={shareIcon}
                  iconPos={"left"}
                  onClick={() => setModal("share")}
                  size={"sm"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {modal === "share" && (
          <Modal setModal={setModal} size={"sm"}>
            <Share setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};

export default Checkin;
