import React, { useState, useRef } from "react";
import styles from "./photo-capture.module.scss";

interface PhotoCaptureProps {
  onPhotoSelected: (file: File) => void;
  onCancel?: () => void;
  className?: string;
}

export const PhotoCapture: React.FC<PhotoCaptureProps> = ({
  onPhotoSelected,
  onCancel,
  className,
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Pass file to parent
    onPhotoSelected(file);
  };

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const handleClear = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className={className || styles["photo-capture"]}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      {preview ? (
        <div className={styles["preview"]}>
          <img src={preview} alt="Preview" />
          <div className={styles["preview-actions"]}>
            <button
              type="button"
              onClick={handleClear}
              className={styles["button-secondary"]}
            >
              Change Photo
            </button>
          </div>
        </div>
      ) : (
        <div className={styles["upload-area"]}>
          <div className={styles["upload-icon"]}>📷</div>
          <h3>Add a Photo</h3>
          <p>Tap to take a photo or select from gallery</p>
          <div className={styles["upload-actions"]}>
            <button
              type="button"
              onClick={handleSelectClick}
              className={styles["button-primary"]}
            >
              Select Photo
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className={styles["button-secondary"]}
              >
                Skip
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
