import {
  aiIcon,
  checkThin,
  chevronBottom,
  filterIcon2,
  mapMinus,
  mapNavigation,
  mapPlus,
} from "@/constants/SVG";
import styles from "./dashboard.module.scss";
import map from "@/assets/images/app/map/map.webp";
import mode1 from "@/assets/images/app/map/mode-1.webp";
import mode2 from "@/assets/images/app/map/mode-2.webp";
import mode3 from "@/assets/images/app/map/mode-3.webp";
import { dashItemsList } from "@/constants/modul";

const Dashboard = ({ setModal }) => {
  return (
    <>
      <div className={styles["map"]}>
        <img src={map} alt="map" />
      </div>
      <div className={styles["dash"]}>
        <div className={styles["content"]}>
          <div className={styles["content__head"]}>
            <div className={styles["content__title"]}>
              <h4>Home</h4>
              {aiIcon}
            </div>
            <div className={styles["content__row"]}>
              <button
                type="button"
                className={styles["content__filter"]}
                onClick={() => setModal("filter-preferences")}
              >
                {filterIcon2}
              </button>
              <div className={styles["content__tag"]}>
                <span></span>
                24 Challenge Available
              </div>
              <button type="button" className={styles["content__close"]}>
                {chevronBottom}
              </button>
            </div>
          </div>
          <div className={styles["content__body"]}>
            <h6>
              Scanning your challenge now. You'll get notified when challenge
              are found.
            </h6>
            <p>2 challenge found out {checkThin}</p>
            <div className={styles["search"]}>
              <input
                type="search"
                placeholder="What are you looking for today?"
              />
            </div>
          </div>
        </div>
        <div className={styles["dash__tools"]}>
          <button type="button">{mapPlus}</button>
          <button type="button">{mapMinus}</button>
          <button type="button">{mapNavigation}</button>
        </div>
        <div className={styles["dash__modes"]}>
          <button type="button">
            <span>
              <img src={mode1} alt="mode" />
            </span>
            <p>Medan</p>
          </button>
          <button type="button">
            <span>
              <img src={mode2} alt="mode" />
            </span>
            <p>Lalu Lintas</p>
          </button>
          <button type="button">
            <span>
              <img src={mode3} alt="mode" />
            </span>
            <p>Transportasi</p>
          </button>
        </div>
        <div className={styles["dash__items"]}>
          {dashItemsList.map((item, index) => {
            return <DashItem itemData={item} key={index} />;
          })}
        </div>
      </div>
    </>
  );
};
const DashItem = ({ itemData }) => {
  return (
    <div className={styles["dashItem"]}>
      {itemData.pro && (
        <div className={styles["dashItem__tag"]}>
          PRO
        </div>
      )}
      <div className={styles["dashItem__image"]}>
        <img src={itemData.image} alt="" />
      </div>
    </div>
  );
};
export default Dashboard;
