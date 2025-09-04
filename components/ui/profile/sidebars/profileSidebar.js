import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Backdrop from "../../common/backdrop";
import { IoWarning } from "react-icons/io5";
import { logoutUser } from "@/redux/actions/authActions";

const ProfileSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();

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
        <div onClick={() => router.push("/profile/edit-profile")}>
          <div>
            <img src="/images/icons/profile-edit.svg" />
            <span>Edit Profile</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/profile/saved-address")}>
          <div>
            <img src="/images/icons/location.svg" />
            <span>Saved Address</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/profile/3d-avatar")}>
          <div>
            <img src="/images/icons/3d-avatar.svg" />
            <span>3D-Avatar</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/profile/favorite-brands")}>
          <div>
            <img src="/images/icons/shopping-bag-favorite.svg" />
            <span>Favourite Brands</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/profile/order-history")}>
          <div>
            <img src="/images/icons/location.svg" />
            <span>Order History</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div onClick={() => router.push("/profile/ratings-and-reviews")}>
          <div>
            <img src="/images/icons/star-line.svg" />
            <span>Ratings and Reviews</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
        </div>
        <div>
          <div>
            <img src="/images/icons/user-switch.svg" />
            <span>Switch to Seller Profile</span>
          </div>
          <img src="/images/icons/arrow-right.svg" />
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

export default ProfileSidebar;
