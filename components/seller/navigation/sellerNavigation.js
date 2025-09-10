import { setActiveTheme } from "@/redux/actions/uiActions";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";
import Input from "../../ui/forms/input";
import { TbNotification } from "react-icons/tb";
import { FaCaretDown } from "react-icons/fa";
import "../../../src/styles/admin.css";
import { use, useEffect, useRef, useState } from "react";
import { BiLogOut } from "react-icons/bi";
import { CiSettings } from "react-icons/ci";
import { GrLanguage } from "react-icons/gr";
import { IoLanguage, IoWarning } from "react-icons/io5";
import { RiHeadphoneLine } from "react-icons/ri";
import { CgDarkMode } from "react-icons/cg";
import { BsToggleOff } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { PiToggleRightFill, PiToggleRightLight } from "react-icons/pi";
import Backdrop from "../../ui/common/backdrop";
import { logoutUser } from "@/redux/actions/authActions";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@/hooks/useAuth";
import { cleanAndFormat } from "@/common/commonFunctions";
import api from "@/api/api";
import { LuBellDot } from "react-icons/lu";

const SellerNavigation = () => {
  const { isAuthenticated, user } = useAuth();
  console.log(user);
  const dispatch = useDispatch();
  const activeTheme = useSelector(selectActiveTheme);
  const toggleTheme = () => {
    dispatch(setActiveTheme(activeTheme === "dark" ? "light" : "dark"));
  };

  const [userInfo, setUserInfo] = useState(null);
  const [sellerLoading, setSellerLoading] = useState(false);

  const fetchUserInfo = async (more = false) => {
    try {
      setSellerLoading(true);
      const response = await api.get("/retailer/profile");
      const retrievedInfo = response?.data?.data || [];
      setUserInfo(retrievedInfo);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setSellerLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const router = useRouter();
  const [hideNot, setHideNot] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    <header>
      <form>
        <Input
          margin="0 0 0 0"
          inputThumbnail="/images/icons/search.svg"
          placeholder="Search..."
        />
      </form>
      {isAuthenticated && (
        <div className="nav-right">
          <div className="notifications">
            <LuBellDot
              style={{ cursor: "pointer", fontSize: "26px" }}
              onClick={() => setHideNot(!hideNot)}
            />
            <div className={`notification-dropdown ${hideNot ? "hide" : ""} `}>
              <header>
                <h4>Notifications</h4>
                <a href="/profile/notifications/">See all</a>
              </header>
              <div>
                <div className="notification-filters">
                  <div>
                    <span className="active">All</span>
                    <span>Arrival</span>
                    <span>Orders</span>
                    <span>Discount</span>
                    <span>Price Drops</span>
                  </div>
                </div>
                <div style={{ padding: "15px" }}>
                  <div>
                    <h4>Older</h4>
                    <div className="notifications">
                      <div>
                        <img src="/images/icons/user.svg" />
                        <div>
                          <div className="timing">
                            <span>unread</span>
                            <span>04:58 PM</span>
                          </div>
                          <div className="heading">
                            <h3>order</h3>
                            <img src="/images/icons/online.svg" />
                          </div>
                          <p>Your order #43 has been successfully paid.</p>
                        </div>
                      </div>

                      <div>
                        <img src="/images/icons/user.svg" />
                        <div>
                          <div className="timing">
                            <span>unread</span>
                            <span>04:40 PM</span>
                          </div>
                          <div className="heading">
                            <h3>order</h3>
                            <img src="/images/icons/online.svg" />
                          </div>
                          <p>Your order #42 has been cancelled successfully.</p>
                        </div>
                      </div>

                      <div>
                        <img src="/images/icons/user.svg" />
                        <div>
                          <div className="timing">
                            <span>unread</span>
                            <span>04:29 PM</span>
                          </div>
                          <div className="heading">
                            <h3>order</h3>
                            <img src="/images/icons/online.svg" />
                          </div>
                          <p>Your order #41 has been cancelled successfully.</p>
                        </div>
                      </div>

                      <div>
                        <img src="/images/icons/user.svg" />
                        <div>
                          <div className="timing">
                            <span>unread</span>
                            <span>09:13 AM</span>
                          </div>
                          <div className="heading">
                            <h3>order</h3>
                            <img src="/images/icons/online.svg" />
                          </div>
                          <p>Your order #40 has been cancelled successfully.</p>
                        </div>
                      </div>

                      <div>
                        <img src="/images/icons/user.svg" />
                        <div>
                          <div className="timing">
                            <span>unread</span>
                            <span>07:33 PM</span>
                          </div>
                          <div className="heading">
                            <h3>order</h3>
                            <img src="/images/icons/online.svg" />
                          </div>
                          <p>Your order #12 has been successfully paid.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <footer>
                <img alt="User" src="/images/illustrations/avatar.png" />
                <div>
                  <strong>{cleanAndFormat(user.name)}</strong>
                  <span>{user.email}</span>
                </div>
              </footer>
            </div>
          </div>

          <div className="user-card">
            <div
              ref={buttonRef}
              className="top"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <img
                src={`${
                  userInfo && userInfo.retailer_profile.avatar
                    ? userInfo.retailer_profile.avatar
                    : "/images/illustrations/avatar.png"
                }`}
                alt="user avatar"
              />
              <span>
                {userInfo && userInfo.retailer_profile.name
                  ? cleanAndFormat(userInfo.retailer_profile.name)
                  : ""}
              </span>
              <FaCaretDown />
            </div>
            {showDropdown && (
              <div ref={dropdownRef} className="drpdown">
                <header>
                  <img
                    src={`${
                      userInfo && userInfo.retailer_profile.avatar
                        ? userInfo.retailer_profile.avatar
                        : "/images/illustrations/avatar.png"
                    }`}
                    alt="user avatar"
                  />
                  <div>
                    <h4>
                      {userInfo && userInfo.retailer_profile.name
                        ? cleanAndFormat(userInfo.retailer_profile.name)
                        : ""}
                    </h4>
                    <span>Seller</span>
                  </div>
                </header>
                <div className="links">
                  <div onClick={() => toggleTheme()}>
                    <div>
                      <CgDarkMode /> <span>Dark Mode</span>
                    </div>
                    <PiToggleRightLight />
                  </div>
                </div>
                <div className="links">
                  <div onClick={() => router.push("/seller/settings")}>
                    <div>
                      <CiSettings /> <span>Settings</span>
                    </div>
                  </div>
                  <div
                    onClick={() =>
                      router.push("/seller/settings/account/language/")
                    }
                  >
                    <div>
                      <IoLanguage /> <span>Language</span>
                    </div>
                  </div>
                  <div onClick={() => router.push("/seller/settings")}>
                    <div>
                      <RiHeadphoneLine /> <span>Help</span>
                    </div>
                  </div>
                </div>
                <footer>
                  <div onClick={() => setShowLogoutModal(true)}>
                    <BiLogOut /> <span>Log out</span>
                  </div>
                </footer>
              </div>
            )}
          </div>
        </div>
      )}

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
    </header>
  );
};

export default SellerNavigation;
