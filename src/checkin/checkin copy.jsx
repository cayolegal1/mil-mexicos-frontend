// import React from "react";
// import styles from "./checkin.module.scss";
// import {
//   checkIcon,
//   chevronBottom,
//   chevronTop,
//   closeLight,
//   infoIcon,
//   presentIcon,
//   shareIcon,
//   uploadCloud,
// } from "@/constants/SVG";
// import Head from "./components/head";
// import classNames from "classnames";
// import { CustomButton } from "@/components/custom-button/custom-button";

// const Checkin = () => {
//   return (
//     <>
//       <Head />
//       <div className={styles["checkin"]}>
//         <div className={styles["checkinTop"]}>
//           {presentIcon}
//           <p>
//             <span>
//               Earn by inviting other users! Get a referral bonus when they join
//               Milmexico via your link.
//             </span>
//             <a href="#"> Learn more →</a>
//           </p>
//           <div className={styles["checkinTop__close"]}>{closeLight}</div>
//         </div>
//         <div className={styles["road"]}>
//           <div className={classNames(styles["roadItem"], styles["active"])}>
//             <span></span>
//             <p>Arrive at Location</p>
//           </div>
//           <div className={styles["roadItem"]}>
//             <span></span>
//             <p>Upload Proof</p>
//           </div>
//           <div className={styles["roadItem"]}>
//             <span></span>
//             <p>Review & Complete</p>
//           </div>
//         </div>
//         <div className={styles["checkin__col"]}>
//           <div className={styles["checkin__title"]}>
//             <h4>Check in</h4>
//             <p>
//               Invite a new client or add an existing one. Then enter payment
//               details and project scope.
//             </p>
//           </div>
//           <div className={styles["item"]}>
//             <div className={styles["item__head"]}>
//               <span></span>
//               <h5>Location verified at Cenote Calavera</h5>
//               {chevronBottom}
//             </div>
//             <div className={styles["item__body"]}>
//               <div className={styles["location"]}>
//                 <div className={styles["location__title"]}>
//                   <h6>Location</h6>
//                   <h6>Evidence</h6>
//                 </div>
//                 <div className={styles["location__content"]}>
//                   <div className={styles["location__info"]}>
//                     <div className={styles["location__info-row"]}>
//                       <span>Location Verified • 48 km from you {infoIcon}</span>
//                       <p>Nov 4, 2022</p>
//                     </div>
//                     <h6>Cenote Calavera</h6>
//                     <p>Tulum, Quintana Roo, Mexico</p>
//                   </div>
//                   <button type="button">Approve with GPS</button>
//                 </div>
//               </div>
//               <div className={styles["item__bottom"]}>
//                 <CustomButton
//                   title="Next"
//                   styleType="uniqDark"
//                   onClick={() => {}}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className={styles["item"]}>
//             <div className={styles["item__head"]}>
//               <span></span>
//               <h5>Upload Your Photo</h5>
//               {chevronBottom}
//             </div>
//             <div className={styles["item__body"]}>
//               <div className={styles["upload"]}>
//                 <div className={styles["upload__title"]}>
//                   <h6>Capture your moment at Cenote Calavera</h6>
//                   <p>
//                     Show yourself at the cenote with distinctive features
//                     visible
//                   </p>
//                 </div>
//                 <div className={styles["uploadMain"]}>
//                   <div className={styles["uploadMain__icon"]}>
//                     {uploadCloud}
//                   </div>
//                   <p>PNG, JPG or PDF, smaller than 15MB</p>
//                   <h6>
//                     Drag and Drop your file here or <span>Browse file</span>
//                   </h6>
//                   <input type="file" />
//                 </div>
//                 <div className={styles["upload__foot"]}>
//                   <CustomButton
//                     title="Take Photo"
//                     styleType="uniq"
//                     onClick={() => {}}
//                     size={"sm"}
//                   />
//                 </div>
//               </div>
//               <div className={styles["item__foot"]}>
//                 <div className={styles["item__close"]}>{chevronTop}</div>
//                 <CustomButton
//                   title="Next"
//                   styleType="uniqDark"
//                   disabled={true}
//                   onClick={() => {}}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className={styles["item"]}>
//             <div className={styles["item__head"]}>
//               <span></span>
//               <h5>Choose your transport</h5>
//               {chevronBottom}
//             </div>
//             <div className={styles["item__body"]}>
//               <div className={styles["transport"]}>
//                 <div className={styles["transportItem"]}>
//                   <h4>🚗</h4>
//                   <p>Car</p>
//                 </div>
//                 <div className={styles["transportItem"]}>
//                   <h4>🚲</h4>
//                   <p>Bicycle</p>
//                 </div>
//                 <div className={styles["transportItem"]}>
//                   <h4>🚕</h4>
//                   <p>Taxi/Uber</p>
//                 </div>
//                 <div className={styles["transportItem"]}>
//                   <h4>🚶</h4>
//                   <p>Walking</p>
//                 </div>
//                 <div className={styles["transportItem"]}>
//                   <h4>🚌</h4>
//                   <p>Public Bus</p>
//                 </div>
//               </div>
//               <div className={styles["item__foot"]}>
//                 <div className={styles["item__close"]}>{chevronTop}</div>
//                 <CustomButton
//                   title="Next"
//                   styleType="uniqDark"
//                   disabled={true}
//                   onClick={() => {}}
//                 />
//               </div>
//             </div>
//           </div>
//           <div className={styles["item"]}>
//             <div className={styles["item__head"]}>
//               <span></span>
//               <h5>Share Your Experience (Optional)</h5>
//               {chevronBottom}
//             </div>
//             <div className={styles["item__body"]}>
//               <div className={styles["share"]}>
//                 <div className={styles["shareMessage"]}>
//                   <h6>Share Your Experience (Optional)</h6>
//                   <div className={styles["shareMessage__text"]}>
//                     <textarea
//                       name=""
//                       id=""
//                       placeholder="Tell us about your experience at Cenote Calavera... Was the water clear? How was the cliff jumping? Any tips  for future visitors?"
//                       rows={5}
//                     ></textarea>
//                   </div>
//                 </div>
//                 <div className={styles["shareReview"]}>
//                   <span>ℹ️</span>
//                   <p>
//                     <b>Review Process:</b>
//                     Your check-in will be automatically verified using GPS
//                     location and photo analysis. If additional review is needed,
//                     our team will review within 24 hours. You'll be notified
//                     once approved and XP will be added to your account.
//                   </p>
//                 </div>
//                 <div className={styles["shareSubmit"]}>
//                   <div className={styles["shareSubmit__head"]}>
//                     <h5>Ready to Submit?</h5>
//                     <div className={styles["shareSubmit__xp"]}>
//                       <span>⭐</span>
//                       +150 XP
//                     </div>
//                   </div>
//                   <ul>
//                     <li className={styles["active"]}>
//                       <span>✓</span>
//                       <p>Location verified at Cenote Calavera</p>
//                     </li>
//                     <li>
//                       <span>○</span>
//                       <p>Photo uploaded showing you at the cenote</p>
//                     </li>
//                     <li>
//                       <span>○</span>
//                       <p>Transportation method selected</p>
//                     </li>
//                   </ul>
//                   <div className={styles["shareSubmit__foot"]}>
//                     <CustomButton
//                       title="Submit Check-in"
//                       styleType="uniqDark"
//                       disabled={true}
//                       icon={checkIcon}
//                       iconPos={"left"}
//                       onClick={() => {}}
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className={styles["itemReview"]}></div>
//             </div>
//           </div>
//           <div className={styles["content"]}>
//             <div className={styles["contentRow"]}>
//               <div className={styles["contentRow__content"]}>
//                 <h6>Make this check-in public</h6>
//                 <p>Share with the MilMexicos community</p>
//               </div>
//               <div className={styles["toggle"]}>
//                 <input type="checkbox" defaultChecked />
//                 <span></span>
//               </div>
//             </div>
//             <div className={styles["contentRow"]}>
//               <div className={styles["contentRow__content"]}>
//                 <h6>Share on social media</h6>
//                 <p>Share your check-in with friends</p>
//               </div>
//               <div className={styles["contentRow__button"]}>
//                 <CustomButton
//                   title="Share"
//                   styleType="uniq"
//                   icon={shareIcon}
//                   iconPos={"left"}
//                   onClick={() => {}}
//                   size={"sm"}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Checkin;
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

const Checkin = () => {
  const [openItems, setOpenItems] = useState({ 1: true });
  const [selectedTransport, setSelectedTransport] = useState(null);

  const toggleItem = (i) =>
    setOpenItems((prev) => ({ ...prev, [i]: !prev[i] }));
  const closeItem = (i) =>
    setOpenItems((prev) => ({ ...prev, [i]: false }));

  return (
    <>
      <Head />
      <div className={styles["checkin"]}>
        <div className={styles["checkinTop"]}>
          {presentIcon}
          <p>
            <span>
              Earn by inviting other users! Get a referral bonus when they join
              Milmexico via your link.
            </span>
            <a href="#"> Learn more →</a>
          </p>
          <div className={styles["checkinTop__close"]}>{closeLight}</div>
        </div>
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
                    onClick={() => {}}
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
                    <input type="file" />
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
                    disabled={true}
                    onClick={() => {}}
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
                  <div
                    className={styles["transportItem"]}
                    onClick={() => setSelectedTransport("car")}
                  >
                    <h4>🚗</h4>
                    <p>Car</p>
                  </div>
                  <div
                    className={styles["transportItem"]}
                    onClick={() => setSelectedTransport("bicycle")}
                  >
                    <h4>🚲</h4>
                    <p>Bicycle</p>
                  </div>
                  <div
                    className={styles["transportItem"]}
                    onClick={() => setSelectedTransport("taxi")}
                  >
                    <h4>🚕</h4>
                    <p>Taxi/Uber</p>
                  </div>
                  <div
                    className={styles["transportItem"]}
                    onClick={() => setSelectedTransport("walking")}
                  >
                    <h4>🚶</h4>
                    <p>Walking</p>
                  </div>
                  <div
                    className={styles["transportItem"]}
                    onClick={() => setSelectedTransport("bus")}
                  >
                    <h4>🚌</h4>
                    <p>Public Bus</p>
                  </div>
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
                    onClick={() => {}}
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
                        name=""
                        id=""
                        placeholder="Tell us about your experience at Cenote Calavera... Was the water clear? How was the cliff jumping? Any tips  for future visitors?"
                        rows={5}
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
                        title="Submit Check-in"
                        styleType="uniqDark"
                        disabled={true}
                        icon={checkIcon}
                        iconPos={"left"}
                        onClick={() => {}}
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
                  onClick={() => {}}
                  size={"sm"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkin;
