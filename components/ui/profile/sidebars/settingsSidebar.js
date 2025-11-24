import { setActiveTheme } from "@/redux/actions/uiActions";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Backdrop from "../../common/backdrop";
import { IoLanguage, IoSunnyOutline, IoWarning } from "react-icons/io5";
import { logoutUser } from "@/redux/actions/authActions";
import { PiToggleLeftFill, PiToggleRightFill } from "react-icons/pi";
import { GrShieldSecurity } from "react-icons/gr";
import { GoChevronRight } from "react-icons/go";
import { CgDarkMode } from "react-icons/cg";
import { LuBellDot } from "react-icons/lu";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { useTranslations } from "next-intl";

const SettingsSidebar = () => {
  const t = useTranslations("userSidebar");
  const router = useRouter();
  const dispatch = useDispatch();
  const activeTheme = useSelector(selectActiveTheme);
  const toggleTheme = () => {
    dispatch(setActiveTheme(activeTheme === "dark" ? "light" : "dark"));
  };

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    setShouldRedirect(true);
  };

  useEffect(() => {
    if (shouldRedirect) {
      router.push("/login");
    }
  }, [shouldRedirect, router]);

  return (
    <>
      <aside>
        <div onClick={() => router.push("/settings/notifications")}>
          <div>
            <LuBellDot />
            <span>{t("notifications")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/settings/security")}>
          <div>
            <GrShieldSecurity />
            <span>{t("security")}</span>
          </div>
          <GoChevronRight />
        </div>

        <div onClick={() => router.push("/settings/language")}>
          <div>
            <IoLanguage />
            <span>{t("language")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div>
            {activeTheme === "dark" ? <IoSunnyOutline /> : <CgDarkMode />}

            <span>
              {activeTheme === "dark" ? t("lightMode") : t("darkMode")}
            </span>
          </div>

          {activeTheme === "dark" ? (
            <PiToggleRightFill
              style={{ color: "blue", fontSize: "28px" }}
              onClick={toggleTheme}
            />
          ) : (
            <PiToggleLeftFill
              style={{ color: "#eeeeee", fontSize: "28px" }}
              onClick={toggleTheme}
            />
          )}
        </div>
        <div>
          <div onClick={() => setShowLogoutModal(true)}>
            <RiLogoutCircleRLine className="red" />
            <span style={{ color: "rgba(179, 38, 30, 1)" }}>{t("logOut")}</span>
          </div>
        </div>
      </aside>
      {showLogoutModal && (
        <div style={{ position: "absolute" }} className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>{t("logOut")}</h4>

                <p
                  style={{
                    color: "rgba(82, 88, 102, 1)",
                    marginBottom: "5px",
                  }}
                >
                  {t("wantToLogout")}
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setShowLogoutModal(false)}
                >
                  {t("cancel")}
                </button>
                <button
                  style={{ border: "none" }}
                  className="dcancel"
                  onClick={() => handleLogout()}
                >
                  {t("confirm")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SettingsSidebar;
