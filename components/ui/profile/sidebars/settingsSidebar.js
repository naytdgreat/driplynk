import { setActiveTheme } from "@/redux/actions/uiActions";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Backdrop from "../../common/backdrop";
import { IoWarning } from "react-icons/io5";
import { logoutUser } from "@/redux/actions/authActions";

const SettingsSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const activeTheme = useSelector(selectActiveTheme);
  const toggleTheme = () => {
    dispatch(setActiveTheme(activeTheme === "dark" ? "light" : "dark"));
    console.log(activeTheme);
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
            <img src="/images/icons/notification-square.svg" />
            <span>Notifications</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/settings/security")}>
          <div>
            <img src="/images/icons/security-lock.svg" />
            <span>Security</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>

        <div onClick={() => router.push("/settings/language")}>
          <div>
            <img src="/images/icons/language-square.svg" />
            <span>Language</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div>
          <div>
            <img src="/images/icons/shopping-bag-favorite.svg" />
            <span>Dark Mode</span>
          </div>
          <img
            onClick={toggleTheme}
            src={
              activeTheme === "light"
                ? "/images/icons/toggle-off.png"
                : "/images/icons/toggle-on.png"
            }
          />
        </div>
        <div>
          <div onClick={() => setShowLogoutModal(true)}>
            <img src="/images/icons/logout.svg" />
            <span style={{ color: "rgba(179, 38, 30, 1)" }}>Log out</span>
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
                <h4>Log out</h4>

                <p
                  style={{
                    color: "rgba(82, 88, 102, 1)",
                    marginBottom: "5px",
                  }}
                >
                  Are you sure you want to log out of your account??
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
                <button
                  style={{ border: "none" }}
                  className="dcancel"
                  onClick={() => handleLogout()}
                >
                  Confirm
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
