import React from "react";
import styles from "./challenge-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { eyeLash, heartIcon, starBullet, uploadIcon } from "@/constants/SVG";
import avatar1 from "@/assets/images/app/avatars/6.webp";
import avatar2 from "@/assets/images/app/avatars/7.webp";
import avatar3 from "@/assets/images/app/avatars/8.webp";
import { ChallengeRule, ChallengeDestination, ProTip } from "@/types/challenge";

import explorer1 from "@/assets/images/app/explorers/1.webp";
import explorer2 from "@/assets/images/app/explorers/2.webp";
import explorer3 from "@/assets/images/app/explorers/3.webp";
import explorer4 from "@/assets/images/app/explorers/4.webp";
import RelatedChallenges from "./components/related-challenges";
import destIcon1 from "@/assets/images/app/destinations/icons/1.svg";
import destIcon2 from "@/assets/images/app/destinations/icons/2.svg";
import destIcon3 from "@/assets/images/app/destinations/icons/3.svg";
import destIcon4 from "@/assets/images/app/destinations/icons/4.svg";
import destIcon5 from "@/assets/images/app/destinations/icons/5.svg";
import destImage1 from "@/assets/images/app/destinations/1.webp";
import destImage2 from "@/assets/images/app/destinations/2.webp";
import classNames from "classnames";
import { useParams, useNavigate } from "react-router-dom";
import { useChallenge } from "../../../hooks/useChallenges";
import { useCheckins } from "../../../hooks/useCheckins";

const ChallengeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { challenge, loading, error } = useChallenge(parseInt(id || "0"));
  const navigate = useNavigate();

  const handleCheckIn = () => {
    if (!challenge) return;
    navigate(`/checkin?challengeId=${challenge.id}`);
  };

  const handleViewMap = () => {
    // TODO: Navigate to map view
    console.log("View map clicked");
  };

  if (loading) {
    return (
      <div className={styles["detail"]}>
        <div className={styles["head"]}>
          <div className={styles["head__title"]}>
            <h4>Loading...</h4>
            <p>Loading challenge details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !challenge) {
    return (
      <div className={styles["detail"]}>
        <div className={styles["head"]}>
          <div className={styles["head__title"]}>
            <h4>Challenge Not Found</h4>
            <p>The challenge you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles["detail"]}>
      <div className={styles["head"]}>
        <div className={styles["head__title"]}>
          <h4>{challenge.title}</h4>
          <p>{challenge.description}</p>
        </div>
        <div className={styles["head__buttons"]}>
          <CustomButton
            title="Check In"
            styleType="uniq"
            onClick={handleCheckIn}
          />
          <CustomButton
            title="View Map"
            styleType="uniqDark"
            onClick={handleViewMap}
          />
        </div>
      </div>
      <div className={styles["start"]}>
        <div className={styles["start__icon"]}>{heartIcon}</div>
      </div>
      <div className={styles["detailTop"]}>
        <div className={styles["detailTop__buttons"]}>
          <CustomButton
            title="Running Challenge"
            styleType="uniq"
            onClick={() => {}}
          />
          <CustomButton
            title="Share"
            icon={uploadIcon}
            iconPos={"left"}
            styleType="uniq"
            onClick={() => {}}
          />
        </div>
        <div className={styles["join"]}>
          <div className={styles["join__row"]}>
            {challenge.topExplorers && challenge.topExplorers.length > 0 ? (
              challenge.topExplorers.slice(0, 3).map((explorer, index) => (
                <div key={explorer.id} className={styles["join__item"]}>
                  <img
                    src={explorer.user.avatar || avatar1}
                    alt={explorer.user.name}
                  />
                </div>
              ))
            ) : (
              <>
                <div className={styles["join__item"]}>
                  <img src={avatar1} alt="avatar" />
                </div>
                <div className={styles["join__item"]}>
                  <img src={avatar2} alt="avatar" />
                </div>
                <div className={styles["join__item"]}>
                  <img src={avatar3} alt="avatar" />
                </div>
              </>
            )}
          </div>
          <p>{challenge.participantsCount || 0} travelers are participating</p>
        </div>
        <div className={styles["detailTop__row"]}>
          <div className={styles["detailTop__col"]}>
            <h6>{challenge.isGeolocated ? "GPS" : "Manual"}</h6>
            <p>Type</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>{challenge.difficulty}</h6>
            <p>Difficulty</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>{challenge.isFeatured ? "Featured" : "Regular"}</h6>
            <p>Status</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>+{challenge.xpReward} XP</h6>
            <p>Reward</p>
          </div>
        </div>
      </div>
      <div className={styles["detail__col"]}>
        <div className={styles["detailMain"]}>
          <div
            className={styles["detailMain__video"]}
            aria-label="Challenge video"
          >
            {challenge.videoUrl ? (
              <iframe
                src={challenge.videoUrl}
                title={challenge.title}
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
              ></iframe>
            ) : (
              <div className={styles["no-video"]}>
                <p>No video available for this challenge</p>
              </div>
            )}
          </div>
          <div className={styles["detailMain__text"]}>
            <p>{challenge.description}</p>
          </div>
        </div>
        <div className={styles["detailTabs"]}>
          <a href="#rules" className={styles["active"]}>
            Challenge Rules
          </a>
          <a href="#destinations">Challenge Destinations</a>
          <a href="#proTips">Pro Tips</a>
          <a href="#topExplorers">Top Explorers</a>
        </div>
        <div className={styles["anchor"]} id="rules"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Rules</h6>
          </div>
          <ul className={styles["rules"]}>
            {Array.isArray(challenge.challengeRules) &&
            challenge.challengeRules.length > 0 ? (
              challenge.challengeRules.map(
                (rule: ChallengeRule, index: number) => (
                  <li key={index}>
                    {starBullet}
                    <p>{rule.rule}</p>
                  </li>
                )
              )
            ) : (
              <li>
                {starBullet}
                <p>No specific rules defined for this challenge.</p>
              </li>
            )}
          </ul>
        </div>
        <div className={styles["anchor"]} id="destinations"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Destinations</h6>
          </div>
          <div className={styles["dests"]}>
            {Array.isArray(challenge.destinations) &&
            challenge.destinations.length > 0 ? (
              challenge.destinations.map(
                (destination: ChallengeDestination, index: number) => (
                  <div
                    key={index}
                    className={classNames(
                      styles["destsItem"],
                      index < 3 ? styles["active"] : ""
                    )}
                  >
                    <div className={styles["destsItem__icon"]}>
                      <img src={destIcon1} alt="icon" />
                    </div>
                    <div className={styles["destsItem__content"]}>
                      <div className={styles["destsItem__title"]}>
                        <h6>{destination.name}</h6>
                        <p>{destination.description}</p>
                      </div>
                      <div className={styles["destsItem__text"]}>
                        <p>
                          📍 {challenge.location?.city || "Mexico"} •{" "}
                          {Math.floor(Math.random() * 100) + 20} km from you
                        </p>
                        <p>💰 Estimated cost: ${destination.estimatedCost}</p>
                      </div>
                      {index < 2 && (
                        <div className={styles["destsItem__images"]}>
                          <div className={styles["destsItem__image"]}>
                            <img
                              src={destination.imageUrl}
                              alt={destination.name}
                            />
                          </div>
                          <div className={styles["destsItem__image"]}>
                            <img src={destImage2} alt="image" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className={styles["destsItem__action"]}>
                      <button type="button">View Photos</button>
                    </div>
                  </div>
                )
              )
            ) : (
              <div className={styles["destsItem"]}>
                <div className={styles["destsItem__icon"]}>
                  <img src={destIcon1} alt="icon" />
                </div>
                <div className={styles["destsItem__content"]}>
                  <div className={styles["destsItem__title"]}>
                    <h6>No destinations specified</h6>
                    <p>This challenge doesn't have specific destinations.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className={styles["anchor"]} id="proTips"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Pro Tips</h6>
          </div>
          <div className={styles["pro"]}>
            <ul className={styles["pro__tips"]}>
              {Array.isArray(challenge.proTips) &&
              challenge.proTips.length > 0 ? (
                challenge.proTips.map((tip: ProTip, index: number) => (
                  <li key={index}>
                    <span>{index + 1}</span>
                    <p>{tip.tip}</p>
                  </li>
                ))
              ) : (
                <li>
                  <span>1</span>
                  <p>No pro tips available for this challenge.</p>
                </li>
              )}
            </ul>
            <div className={styles["pro__text"]}>
              <h6>Challenge Details</h6>
              <p>
                Embark on a colorful journey through Mexico’s Pueblos Mágicos,
                towns officially recognized for their cultural heritage, charm,
                and history.
              </p>
            </div>
            <div className={styles["pro__buttons"]}>
              <CustomButton
                title="Running Challenge"
                styleType="uniq"
                onClick={() => {}}
              />
              <CustomButton
                title="Share"
                icon={uploadIcon}
                iconPos={"left"}
                styleType="uniq"
                onClick={() => {}}
              />
            </div>
            <div className={styles["pro__row"]}>
              <div className={styles["pro__col"]}>
                <h6>Duration {heartIcon}</h6>
                <p>{challenge.estimatedDuration || 0} days</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Participants {eyeLash}</h6>
                <p>{challenge.participantsCount || 0}</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Best Season</h6>
                <p>{challenge.bestSeason || "Year-round"}</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Total Distance</h6>
                <p>
                  {challenge.totalDistance
                    ? `${challenge.totalDistance} km`
                    : "~100 km"}
                </p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Cost Range</h6>
                <p>
                  {challenge.minCost && challenge.maxCost
                    ? `$${challenge.minCost} - $${challenge.maxCost}`
                    : "$100 - $200"}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["anchor"]} id="topExplorers"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Top Explorers</h6>
          </div>
          <div className={styles["explorers"]}>
            {Array.isArray(challenge.topExplorers) &&
            challenge.topExplorers.length > 0 ? (
              challenge.topExplorers.map((explorer, index) => (
                <div key={explorer.id} className={styles["explorersItem"]}>
                  <div className={styles["explorersItem__avatar"]}>
                    <img
                      src={explorer.user.avatar || explorer1}
                      alt={explorer.user.name}
                    />
                  </div>
                  <div className={styles["explorersItem__name"]}>
                    <h6>{explorer.user.name}</h6>
                    <p>
                      Completed in {explorer.completionTime} days • Level{" "}
                      {explorer.user.level} •{explorer.user.totalXp} XP
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <>
                <div className={styles["explorersItem"]}>
                  <div className={styles["explorersItem__avatar"]}>
                    <img src={explorer1} alt="avatar" />
                  </div>
                  <div className={styles["explorersItem__name"]}>
                    <h6>No explorers yet</h6>
                    <p>Be the first to complete this challenge!</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <RelatedChallenges />
    </div>
  );
};

export default ChallengeDetail;
