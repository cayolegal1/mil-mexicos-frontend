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
import { dashItemsList } from "@/constants/modul";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css"; // Import Leaflet CSS
import mode1 from "@/assets/images/app/map/mode-1.webp";
import mode2 from "@/assets/images/app/map/mode-2.webp";
import mode3 from "@/assets/images/app/map/mode-3.webp";
const MapUpdater = ({ zoom, center }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [map, zoom, center]);

  return null;
};
const Dashboard = ({ setModal }) => {
  const [zoom, setZoom] = useState(12);
  const [center] = useState([3.5952, 98.6722]); // Medan, Indonesia (as [lat, lng])
  const [isGrayscale, setIsGrayscale] = useState(true);
  // Zoom in function
  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 1, 20)); // Max zoom 20
  };

  // Zoom out function
  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 1, 1)); // Min zoom 1
  };

  // Recenter map function
  const handleRecenter = () => {
    setZoom(12);
    // The MapUpdater will handle the panTo via useEffect
  };

  return (
    <>
      <div className={styles["dash"]}>
        <div className={styles["map"]}>
          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "100%", width: "100%" }}
            dragging={true}
            touchZoom={true}
            doubleClickZoom={true}
            scrollWheelZoom={true}
            boxZoom={true}
            keyboard={true}
            zoomControl={false}
          >
            <TileLayer
              url={
                isGrayscale
                  ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                  : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              }
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />
            <MapUpdater zoom={zoom} center={center} />
            {dashItemsList.map((item, index) => (
              <Marker
                key={index}
                position={[item.lat, item.lng]}
                icon={
                  new L.Icon({
                    iconUrl: item.image,
                    iconSize: [40, 40],
                    iconAnchor: [20, 40],
                    popupAnchor: [0, -40],
                  })
                }
              />
            ))}
          </MapContainer>
        </div>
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
              Scanning your challenge now. You'll get notified when challenges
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
          <button type="button" onClick={handleZoomIn}>
            {mapPlus}
          </button>
          <button type="button" onClick={handleZoomOut}>
            {mapMinus}
          </button>
          <button type="button" onClick={handleRecenter}>
            {mapNavigation}
          </button>
        </div>
        <div className={styles["dash__modes"]}>
          <button type="button" onClick={() => setIsGrayscale(true)}>
            <span>
              <img src={mode1} alt="mode" />
            </span>
            <p>Medan</p>
          </button>
          <button type="button" onClick={() => setIsGrayscale(false)}>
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
        {/* <div className={styles["dash__items"]}>
          {dashItemsList.map((item, index) => (
            <DashItem itemData={item} key={index} />
          ))}
        </div> */}
      </div>
    </>
  );
};

const DashItem = ({ itemData }) => {
  return (
    <div className={styles["dashItem"]}>
      {itemData.pro && <div className={styles["dashItem__tag"]}>PRO</div>}
      <div className={styles["dashItem__image"]}>
        <img src={itemData.image} alt={itemData.title} />
      </div>
    </div>
  );
};

export default Dashboard;
