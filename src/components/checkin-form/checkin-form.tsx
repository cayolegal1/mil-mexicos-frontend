import React, { useState } from "react";
import { PhotoCapture } from "../photo-capture/photo-capture";
import { useCheckin } from "@/hooks/useCheckin";
import styles from "./checkin-form.module.scss";

interface CheckinFormProps {
  challengeId: number;
  challengeTitle: string;
  onSuccess?: (checkin: any) => void;
  onCancel?: () => void;
}

export const CheckinForm: React.FC<CheckinFormProps> = ({
  challengeId,
  challengeTitle,
  onSuccess,
  onCancel,
}) => {
  const [step, setStep] = useState<"photo" | "details" | "submitting">("photo");
  const [photo, setPhoto] = useState<File | null>(null);
  const [transportMode, setTransportMode] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  
  const { loading, error, uploadProgress, completeCheckin } = useCheckin();

  const handlePhotoSelected = (file: File) => {
    setPhoto(file);
    setStep("details");
  };

  const handleSkipPhoto = () => {
    setPhoto(null);
    setStep("details");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setStep("submitting");
      
      const result = await completeCheckin(
        challengeId,
        photo,
        transportMode || undefined,
        notes || undefined
      );

      // Show success message based on auto-approval
      if (result.wasAutoApproved) {
        alert(`✅ ¡Check-in completado! Has ganado XP. (Auto-aprobado con ${result.confidence}% de confianza)`);
      } else if (photo) {
        alert("📸 Check-in enviado! Tu foto está pendiente de aprobación.");
      } else {
        alert("✅ ¡Check-in completado!");
      }

      if (onSuccess) {
        onSuccess(result.checkin);
      }
    } catch (err: any) {
      console.error("Check-in error:", err);
      alert(err.message || "Error al crear el check-in. Intenta de nuevo.");
      setStep("details");
    }
  };

  if (step === "photo") {
    return (
      <div className={styles["checkin-form"]}>
        <div className={styles["header"]}>
          <h2>Check-in to {challengeTitle}</h2>
          <p>Add a photo to verify your visit</p>
        </div>
        <PhotoCapture
          onPhotoSelected={handlePhotoSelected}
          onCancel={handleSkipPhoto}
        />
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className={styles["cancel-button"]}
          >
            Cancel
          </button>
        )}
      </div>
    );
  }

  if (step === "submitting") {
    return (
      <div className={styles["checkin-form"]}>
        <div className={styles["loading"]}>
          <div className={styles["spinner"]}></div>
          <h3>Creating check-in...</h3>
          {photo && uploadProgress > 0 && (
            <div className={styles["progress"]}>
              <div className={styles["progress-bar"]}>
                <div
                  className={styles["progress-fill"]}
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p>{uploadProgress}% uploaded</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles["checkin-form"]}>
      <div className={styles["header"]}>
        <h2>Complete Your Check-in</h2>
        <p>{challengeTitle}</p>
      </div>

      {photo && (
        <div className={styles["photo-preview"]}>
          <img src={URL.createObjectURL(photo)} alt="Selected" />
          <button
            type="button"
            onClick={() => setStep("photo")}
            className={styles["change-photo"]}
          >
            Change Photo
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles["form"]}>
        <div className={styles["form-group"]}>
          <label htmlFor="transportMode">How did you get here?</label>
          <select
            id="transportMode"
            value={transportMode}
            onChange={(e) => setTransportMode(e.target.value)}
            className={styles["select"]}
          >
            <option value="">Select transport mode</option>
            <option value="foot">On Foot</option>
            <option value="bike">Bicycle</option>
            <option value="motorcycle">Motorcycle</option>
            <option value="car">Car</option>
            <option value="bus">Bus</option>
            <option value="train">Train</option>
            <option value="plane">Plane</option>
            <option value="boat">Boat</option>
          </select>
        </div>

        <div className={styles["form-group"]}>
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share your experience..."
            className={styles["textarea"]}
            rows={4}
            maxLength={500}
          />
          <span className={styles["char-count"]}>{notes.length}/500</span>
        </div>

        {error && <div className={styles["error"]}>{error}</div>}

        <div className={styles["actions"]}>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className={styles["button-secondary"]}
              disabled={loading}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className={styles["button-primary"]}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Complete Check-in"}
          </button>
        </div>
      </form>
    </div>
  );
};
