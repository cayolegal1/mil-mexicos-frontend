import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import styles from "./auth.module.scss";
import SignUp from "./pages/sign-up";
import SignIn from "./pages/sign-in";
import overlay from "@/assets/images/auth/overlay.webp";
import bg from "@/assets/images/auth/bg.webp";
import image from "@/assets/images/auth/image.webp";
import logo from "@/assets/images/logo.svg";
import Code from "./pages/code";

const Auth = () => {
  const location = useLocation();
  const isSignIn = location.pathname === "/auth/";

  return (
    <section className={styles["auth"]}>
      <div className="auto__container ex">
        <div className={styles["auth__inner"]}>
          <div className={styles["auth__row"]}>
            <div className={styles["main"]}>
              <div className={styles["logo"]}>
                <img src={logo} alt="logo" />
              </div>
              <Routes>
                <Route path="" element={<SignIn />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/code" element={<Code />} />
                <Route path="*" element={<Navigate to="" replace={true} />} />
              </Routes>
            </div>

            <div className={styles["content"]}>
              <div className={styles["content__bg"]}>
                <img src={bg} alt="background" />
              </div>

              {isSignIn && (
                <div className={styles["content__overlay"]}>
                  <img src={overlay} alt="overlay" />
                </div>
              )}
              <div className={styles["content__inner"]}>
                {!isSignIn && (
                  <>
                    <div className={styles["content__image"]}>
                      <img src={image} alt="image" />
                    </div>
                    <div className={styles["content__title"]}>
                      <h3 className="big">
                        <span>Towns.</span> Scenic roads.
                      </h3>
                      <p className="big">
                        Local food. Real Culture. <br /> All across Mexico
                      </p>
                    </div>
                  </>
                )}

                <div className={styles["content__copy"]}>
                  <a href="#">Privacy Policy</a>
                  <a href="#">Terms of Service</a>
                  <a href="#">EN / 🇲🇽 ES</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Auth;
