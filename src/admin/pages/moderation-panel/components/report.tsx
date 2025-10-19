import React from "react";
import styles from "../moderation-panel.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { reportList } from "@/constants/modul";
import { useAdmin } from "../../../../hooks/useAdmin";

const ReportItem = ({ itemData, onApprove, onReject }) => {
  return (
    <div className={styles["reportItem"]}>
      <div className={styles["reportItem__main"]}>
        <div className={styles["reportItem__icon"]}>📸</div>
        <div className={styles["reportItem__name"]}>
          <h6>{itemData.title}</h6>
          <p>
            User: {itemData.user} • {itemData.report}
          </p>
          <p className={styles["sm"]}>{itemData.date}</p>
        </div>
      </div>
      <div className={styles["reportItem__buttons"]}>
        <CustomButton title={"Review"} styleType={"light"} onClick={() => {}} />
        <CustomButton
          title={"Approve"}
          styleType={"secondary"}
          onClick={() => onApprove(itemData.id)}
        />
        <CustomButton
          title={"Reject"}
          styleType={"delete"}
          onClick={() => onReject(itemData.id)}
        />
      </div>
    </div>
  );
};
const Report = () => {
  const { photosForModeration, loading, approvePhoto, rejectPhoto } =
    useAdmin();

  const handleApprove = async (checkinId) => {
    try {
      await approvePhoto(checkinId);
    } catch (error) {
      console.error("Failed to approve photo:", error);
    }
  };

  const handleReject = async (checkinId) => {
    try {
      await rejectPhoto(checkinId, "Content does not meet guidelines");
    } catch (error) {
      console.error("Failed to reject photo:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles["report"]}>
        <div className={styles["report__title"]}>
          <h6>Reported Content</h6>
        </div>
        <div className={styles["report__col"]}>
          <div>Loading moderation queue...</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles["report"]}>
      <div className={styles["report__title"]}>
        <h6>Reported Content</h6>
      </div>
      <div className={styles["report__col"]}>
        {photosForModeration.length === 0 ? (
          <div>No photos pending moderation</div>
        ) : (
          photosForModeration.map((photo) => {
            const itemData = {
              id: photo.checkinId,
              title: `Check-in at ${
                photo.location?.name || "Unknown Location"
              }`,
              user: photo.user?.name || "Unknown User",
              report: "Pending review",
              date: new Date(photo.createdAt).toLocaleDateString(),
            };
            return (
              <ReportItem
                itemData={itemData}
                key={photo.checkinId}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default Report;
