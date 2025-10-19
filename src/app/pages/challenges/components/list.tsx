import React from "react";
import styles from "../challenges.module.scss";
import { sortList, stateList, statusList, typeList } from "@/constants/modul";
import CustomSelect from "@/components/custom-select/custom-select";
import classNames from "classnames";
import { locationIcon, tickLarge } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { Challenge } from "../../../../types";
import { useNavigate } from "react-router-dom";
interface ListProps {
  challenges: Challenge[];
  loading: boolean;
}

const List: React.FC<ListProps> = ({ challenges, loading }) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className={styles["list"]}>
        <div className={styles["listHead"]}>
          <div className={styles["listHead__title"]}>
            <h4>List Challenge</h4>
          </div>
        </div>
        <div className={styles["list__row"]}>
          <div>Loading challenges...</div>
        </div>
      </div>
    );
  }

  const activeChallenges = challenges.filter((challenge) => challenge.isActive);
  const completedChallenges = challenges.filter(
    (challenge) => !challenge.isActive
  );

  return (
    <div className={styles["list"]}>
      <div className={styles["listHead"]}>
        <div className={styles["listHead__title"]}>
          <h4>List Challenge</h4>
        </div>
        <div className={styles["listHead__row"]}>
          <button type="button" className={styles["active"]}>
            <b>All </b> {challenges.length}
          </button>
          <button type="button">
            <b>Active </b> {activeChallenges.length}
          </button>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={statusList}
              selected={statusList[0]}
              styleType="rounded"
              onChange={() => {}}
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={typeList}
              selected={typeList[0]}
              styleType="rounded"
              onChange={() => {}}
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={stateList}
              selected={stateList[0]}
              styleType="rounded"
              onChange={() => {}}
            />
          </div>
          <div className={styles["listHead__select"]}>
            <CustomSelect
              list={sortList}
              selected={sortList[0]}
              styleType="rounded"
              onChange={() => {}}
            />
          </div>
        </div>
      </div>
      <div className={styles["list__row"]}>
        {challenges.length === 0 ? (
          <div>No challenges available</div>
        ) : (
          challenges.map((challenge) => {
            return <ChallengeItem challenge={challenge} key={challenge.id} />;
          })
        )}
      </div>
    </div>
  );
};
interface ChallengeItemProps {
  challenge: Challenge;
}

const ChallengeItem: React.FC<ChallengeItemProps> = ({ challenge }) => {
  const navigate = useNavigate();

  const handleViewDetail = () => {
    navigate(`/app/challenge-detail/${challenge.id}`);
  };

  const handleCheckIn = () => {
    navigate(`/checkin?challengeId=${challenge.id}`);
  };

  const getStatusClass = () => {
    if (!challenge.isActive) return "completed";
    return "active";
  };

  const getButtonText = () => {
    if (!challenge.isActive) return "Completed";
    return "Check In";
  };

  const getButtonType = () => {
    if (!challenge.isActive) return "uniqDark";
    return "uniq";
  };

  return (
    <div className={classNames(styles["card"], styles[getStatusClass()])}>
      <div className={styles["card__inner"]}>
        <div className={styles["card__image"]}>
          {challenge.image ? (
            <img src={challenge.image} alt={challenge.title} />
          ) : (
            <div
              style={{
                width: "100%",
                height: "200px",
                backgroundColor: "#f0f0f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#666",
              }}
            >
              No Image
            </div>
          )}
          {!challenge.isActive && <span>{tickLarge}</span>}
        </div>
        <div className={styles["card__top"]}>
          <h5>
            # <b>{challenge.category}</b>
          </h5>
          <div className={styles["card__location"]}>
            {locationIcon}
            {challenge.location?.name || "Mexico"}
          </div>
        </div>
        <div className={styles["card__content"]}>
          <div className={styles["card__title"]}>
            <h4>{challenge.title}</h4>
            <p>{challenge.description}</p>
          </div>
          <div className={styles["card__row"]}>
            <div className={styles["card__col"]}>
              <h6>{challenge.difficulty}</h6>
              <p>Difficulty</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{challenge.xpReward}</h6>
              <p>XP Reward</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{challenge.isGeolocated ? "GPS" : "Manual"}</h6>
              <p>Type</p>
            </div>
            <div className={styles["card__col"]}>
              <h6>{challenge.isFeatured ? "Featured" : "Regular"}</h6>
              <p>Status</p>
            </div>
          </div>
          <div className={styles["progress"]}>
            <h6>{challenge.isActive ? "Active" : "Completed"}</h6>
            <div className={styles["progress__row"]}>
              <div className={styles["progress__bar"]}>
                <span
                  style={{ width: challenge.isActive ? "0%" : "100%" }}
                ></span>
              </div>
              <p>{challenge.isActive ? "0%" : "100%"}</p>
            </div>
          </div>
        </div>
        <div className={styles["card__foot"]}>
          <button onClick={handleViewDetail} className={styles["card__detail"]}>
            View Detail
          </button>
          <div className={styles["card__button"]}>
            <CustomButton
              title={getButtonText()}
              styleType={getButtonType()}
              onClick={challenge.isActive ? handleCheckIn : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default List;
