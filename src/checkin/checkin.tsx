import React, { useState } from "react";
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
import { useCheckins } from "../hooks/useCheckins";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiService } from "../services/api";

const Checkin = () => {
  const [openItems, setOpenItems] = useState({ 1: true });
  const [selectedTransport, setSelectedTransport] = useState(null);
  const [showTop, setShowTop] = useState(true);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isReadyToSubmit = uploadedFile && selectedTransport;
  const [modal, setModal] = useState(null);
  
  const { createCheckin } = useCheckins();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const challengeId = searchParams.get('challengeId');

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

  const handleSubmitCheckin = async () => {
    if (!challengeId || !user) {
      console.error('Missing challenge ID or user');
      return;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = null;
      
      // Upload file if provided
      if (uploadedFile) {
        const uploadResponse = await apiService.uploadFile(uploadedFile);
        imageUrl = uploadResponse.url;
      }

      // Get user's current location
      let latitude = 0;
      let longitude = 0;
      
      if (navigator.geolocation) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
          });
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
        } catch (error) {
          console.warn('Could not get location:', error);
        }
      }

      await createCheckin({
        challengeId: parseInt(challengeId),
        latitude,
        longitude,
        notes: notes || `Check-in via ${selectedTransport}`,
        image: imageUrl,
        transportMode: selectedTransport,
      });
      
      // Navigate back to challenges or dashboard
      navigate('/app/challenges');
    } catch (error) {
      console.error('Check-in failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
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
            <h4>Check in</h4>
            <p>
              Invite a new client or add an existing one. Then enter payment
              details and project scope.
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
              <h5>Location verified at Cenote Calavera</h5>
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
                          Location Verified • 48 km from you {infoIcon}
                        </span>
                        <p>Nov 4, 2022</p>
                      </div>
                      <h6>Cenote Calavera</h6>
                      <p>Tulum, Quintana Roo, Mexico</p>
                    </div>
                    <button type="button">Approve with GPS</button>
                  </div>
                </div>
                <div className={styles["item__bottom"]}>
                  <CustomButton
                    title="Next"
                    styleType="uniqDark"
                    onClick={() => goToNext(1)}
                  />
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
                    <h6>Capture your moment at Cenote Calavera</h6>
                    <p>
                      Show yourself at the cenote with distinctive features
                      visible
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
                        placeholder="Tell us about your experience at Cenote Calavera... Was the water clear? How was the cliff jumping? Any tips  for future visitors?"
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
                        +150 XP
                      </div>
                    </div>
                    <ul>
                      <li className={styles["active"]}>
                        <span>✓</span>
                        <p>Location verified at Cenote Calavera</p>
                      </li>
                      <li>
                        <span>○</span>
                        <p>Photo uploaded showing you at the cenote</p>
                      </li>
                      <li>
                        <span>○</span>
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
