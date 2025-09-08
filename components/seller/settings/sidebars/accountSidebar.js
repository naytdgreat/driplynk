import { setActiveTheme } from "@/redux/actions/uiActions";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";
import { IoNotificationsOutline, IoWarning } from "react-icons/io5";
import { GrShieldSecurity } from "react-icons/gr";
import { IoLanguage } from "react-icons/io5";
import { CgDarkMode } from "react-icons/cg";
import Backdrop from "../../../ui/common/backdrop";
import { logoutUser } from "@/redux/actions/authActions";
import { useEffect, useState } from "react";

const AdminAccountSidebar = () => {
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
        <div
          onClick={() => router.push("/seller/settings/account/notifications")}
        >
          <div>
            <IoNotificationsOutline />
            <span>Notifications</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/seller/settings/account/security")}>
          <div>
            <GrShieldSecurity />
            <span>Security</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/seller/settings/account/language")}>
          <div>
            <IoLanguage />
            <span>Language</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div onClick={() => toggleTheme()}>
            <CgDarkMode />
            <span>{activeTheme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div onClick={() => setShowLogoutModal(true)}>
            <RiLogoutCircleRLine className="red" />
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
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to log out of your account??
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={() => handleLogout()}>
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

export default AdminAccountSidebar;
