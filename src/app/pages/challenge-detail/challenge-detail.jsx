import React from "react";
import styles from "./challenge-detail.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { eyeLash, heartIcon, starBullet, uploadIcon } from "@/constants/SVG";
import avatar1 from "@/assets/images/app/avatars/6.webp";
import avatar2 from "@/assets/images/app/avatars/7.webp";
import avatar3 from "@/assets/images/app/avatars/8.webp";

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

const ChallengeDetail = () => {
  return (
    <div className={styles["detail"]}>
      <div className={styles["head"]}>
        <div className={styles["head__title"]}>
          <h4>Pueblos Mágicos</h4>
          <p>Explore the Magical Towns Across Beautiful Mexico Today</p>
        </div>
        <div className={styles["head__buttons"]}>
          <CustomButton
            title="Check In"
            styleType="uniq"
            onClick={() => {}}
          />
          <CustomButton
            title="View Map"
            styleType="uniqDark"
            onClick={() => {}}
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
            <div className={styles["join__item"]}>
              <img src={avatar1} alt="avatar" />
            </div>
            <div className={styles["join__item"]}>
              <img src={avatar2} alt="avatar" />
            </div>
            <div className={styles["join__item"]}>
              <img src={avatar3} alt="avatar" />
            </div>
          </div>
          <p>1,086 traveler join are participating</p>
        </div>
        <div className={styles["detailTop__row"]}>
          <div className={styles["detailTop__col"]}>
            <h6>220 km</h6>
            <p>Distance</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>Medium</h6>
            <p>Difficulty</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>1,567</h6>
            <p>Visitors</p>
          </div>
          <div className={styles["detailTop__col"]}>
            <h6>+200 XP</h6>
            <p>Reward</p>
          </div>
        </div>
      </div>
      <div className={styles["detail__col"]}>
        <div className={styles["detailMain"]}>
          <div className={styles["detailMain__video"]} aria-label="Vimeo video">
            <iframe
              src="https://player.vimeo.com/video/357274789?title=0&byline=0&portrait=0"
              title="Beautiful Nature"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
          <div className={styles["detailMain__text"]}>
            <p>
              Embark on a colorful journey through Mexico’s Pueblos Mágicos,
              towns officially recognized for their cultural heritage, charm,
              and history. Wander through cobblestone streets, admire colonial
              architecture, visit vibrant plazas, and experience the traditions
              that make these towns magical. Each destination offers a unique
              mix of folklore, cuisine, and community spirit.
            </p>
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
            <li>
              {starBullet}
              <p>
                Visit at least 5 designated Pueblos Mágicos within the challenge
                timeframe
              </p>
            </li>
            <li>
              {starBullet}
              <p>
                Upload photo proof of yourself in each town, highlighting local
                landmarks or traditions
              </p>
            </li>
            <li>
              {starBullet}
              <p>
                Support the local economy — eat at local restaurants, shop from
                artisans, and use community services
              </p>
            </li>
            <li>
              {starBullet}
              <p>
                Respect traditions and the environment — no littering, respect
                photography restrictions.
              </p>
            </li>
            <li>
              {starBullet}
              <p>
                Share your journey by writing a short comment or tip about each
                town you explore
              </p>
            </li>
          </ul>
        </div>
        <div className={styles["anchor"]} id="destinations"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Destinations</h6>
          </div>
          <div className={styles["dests"]}>
            <div className={classNames(styles["destsItem"], styles["active"])}>
              <div className={styles["destsItem__icon"]}>
                <img src={destIcon1} alt="icon" />
              </div>
              <div className={styles["destsItem__content"]}>
                <div className={styles["destsItem__title"]}>
                  <h6>San Cristóbal de las Casas</h6>
                  <p>Two connected cenotes perfect for snorkeling and diving</p>
                </div>
                <div className={styles["destsItem__text"]}>
                  <p>📍 Tulum, Quintana Roo • 45 km from you</p>
                </div>
                <div className={styles["destsItem__images"]}>
                  <div className={styles["destsItem__image"]}>
                    <img src={destImage1} alt="image" />
                  </div>
                  <div className={styles["destsItem__image"]}>
                    <img src={destImage2} alt="image" />
                  </div>
                </div>
              </div>
              <div className={styles["destsItem__action"]}>
                <button type="button">View Photos</button>
              </div>
            </div>
            <div className={classNames(styles["destsItem"], styles["active"])}>
              <div className={styles["destsItem__icon"]}>
                <img src={destIcon2} alt="icon" />
              </div>
              <div className={styles["destsItem__content"]}>
                <div className={styles["destsItem__title"]}>
                  <h6>Valle de Bravo</h6>
                  <p>
                    Stunning cenote with incredible stalactites and stalagmites
                  </p>
                </div>
                <div className={styles["destsItem__text"]}>
                  <p>📍 Tulum, Quintana Roo • 52 km from you</p>
                </div>
              </div>
              <div className={styles["destsItem__action"]}>
                <button type="button">View Photos</button>
              </div>
            </div>
            <div className={classNames(styles["destsItem"], styles["active"])}>
              <div className={styles["destsItem__icon"]}>
                <img src={destIcon3} alt="icon" />
              </div>
              <div className={styles["destsItem__content"]}>
                <div className={styles["destsItem__title"]}>
                  <h6>Taxco</h6>
                  <p>Deep blue cenote surrounded by jungle vegetation</p>
                </div>
                <div className={styles["destsItem__text"]}>
                  <p>📍 Playa del Carmen, Quintana Roo • 38 km from you</p>
                </div>
              </div>
              <div className={styles["destsItem__action"]}>
                <button type="button">View Photos</button>
              </div>
            </div>
            <div className={styles["destsItem"]}>
              <div className={styles["destsItem__icon"]}>
                <img src={destIcon4} alt="icon" />
              </div>
              <div className={styles["destsItem__content"]}>
                <div className={styles["destsItem__title"]}>
                  <h6>Tequila</h6>
                  <p>
                    Skull-shaped cenote opening with thrilling cliff jumping
                  </p>
                </div>
                <div className={styles["destsItem__text"]}>
                  <p>📍 Tulum, Quintana Roo • 48 km from you</p>
                </div>
                <div className={styles["destsItem__buttons"]}>
                  <CustomButton
                    title="Check In"
                    styleType="uniq"
                    onClick={() => {}}
                  />
                  <CustomButton
                    title="Direction"
                    styleType="uniqDark"
                    onClick={() => {}}
                  />
                </div>
              </div>
            </div>
            <div className={styles["destsItem"]}>
              <div className={styles["destsItem__icon"]}>
                <img src={destIcon5} alt="icon" />
              </div>
              <div className={styles["destsItem__content"]}>
                <div className={styles["destsItem__title"]}>
                  <h6>Bernal</h6>
                  <p>Sacred cenote near Chichen Itza with hanging vines</p>
                </div>
                <div className={styles["destsItem__text"]}>
                  <p>📍 Tulum, Quintana Roo • 48 km from you</p>
                </div>
                <div className={styles["destsItem__info"]}>
                  <h6>Info</h6>
                  <p>
                    Sacred cenote used by the ancient Maya for ceremonies.
                    Features hanging vines and roots creating a magical
                    atmosphere. Often combined with Chichen Itza visits.
                  </p>
                  <div className={styles["destsItem__tags"]}>
                    <div className={styles["destsItem__tag"]}>
                      Fee : $80 MXN (~$5 USD)
                    </div>
                    <div className={styles["destsItem__tag"]}>
                      Open : 9:00 AM - 5:00 PM
                    </div>
                    <div className={styles["destsItem__tag"]}>
                      Depth : 40m (131ft)
                    </div>
                    <div className={styles["destsItem__tag"]}>
                      Combo Ticket : With Chichen Itza $613 MXN
                    </div>
                  </div>
                  <p>
                    Visitor Tips <br />
                    Combine with Chichen Itza visit • Very touristy but worth it
                    • Life jackets required • Spectacular natural cathedral
                    setting
                  </p>
                </div>
              </div>
              <div className={styles["destsItem__action"]}>
                <button type="button">View Detail</button>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["anchor"]} id="proTips"></div>
        <div className={styles["content"]}>
          <div className={styles["content__title"]}>
            <h6>Pro Tips</h6>
          </div>
          <div className={styles["pro"]}>
            <ul className={styles["pro__tips"]}>
              <li>
                <span>1</span>
                <p>
                  Visit towns during local festivals for authentic cultural
                  experiences
                </p>
              </li>
              <li>
                <span>2</span>
                <p>Try regional foods unique to each Pueblo Mágico</p>
              </li>
              <li>
                <span>3</span>
                <p>
                  Travel light and use comfortable walking shoes — many towns
                  have hilly streets
                </p>
              </li>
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
                <p>1,247 explorers</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Participants {eyeLash}</h6>
                <p>72</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Best Season</h6>
                <p>Nov - Apr</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Total Distance</h6>
                <p>~180 km</p>
              </div>
              <div className={styles["pro__col"]}>
                <h6>Avg. Cost</h6>
                <p>$200 - $300</p>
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
            <div className={styles["explorersItem"]}>
              <div className={styles["explorersItem__avatar"]}>
                <img src={explorer1} alt="avatar" />
              </div>
              <div className={styles["explorersItem__name"]}>
                <h6>Emili Iv</h6>
                <p>Completed in 12 days</p>
              </div>
            </div>
            <div className={styles["explorersItem"]}>
              <div className={styles["explorersItem__avatar"]}>
                <img src={explorer2} alt="avatar" />
              </div>
              <div className={styles["explorersItem__name"]}>
                <h6>Ben Huffman</h6>
                <p>Completed in 15 days</p>
              </div>
            </div>
            <div className={styles["explorersItem"]}>
              <div className={styles["explorersItem__avatar"]}>
                <img src={explorer3} alt="avatar" />
              </div>
              <div className={styles["explorersItem__name"]}>
                <h6>Fred Moon</h6>
                <p>Completed in 18 days</p>
              </div>
            </div>
            <div className={styles["explorersItem"]}>
              <div className={styles["explorersItem__avatar"]}>
                <img src={explorer4} alt="avatar" />
              </div>
              <div className={styles["explorersItem__name"]}>
                <h6>Fabian Albert</h6>
                <p>Day 18 of 30</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RelatedChallenges />
    </div>
  );
};

export default ChallengeDetail;
