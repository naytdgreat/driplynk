import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Backdrop from "../../common/backdrop";
import { IoStarOutline, IoWarning } from "react-icons/io5";
import { logoutUser } from "@/redux/actions/authActions";
import { TbShoppingBagHeart, TbUserEdit } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { PiVectorThreeDuotone } from "react-icons/pi";
import { GoChevronRight } from "react-icons/go";
import { CgNotes } from "react-icons/cg";
import { AiOutlineUserSwitch } from "react-icons/ai";
import { RiLogoutCircleRLine } from "react-icons/ri";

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
            <TbUserEdit />
            <span>Edit Profile</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/saved-address")}>
          <div>
            <GrLocation />
            <span>Saved Address</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/3d-avatar")}>
          <div>
            <PiVectorThreeDuotone />
            <span>3D-Avatar</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/favorite-brands")}>
          <div>
            <TbShoppingBagHeart />
            <span>Favourite Brands</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/order-history")}>
          <div>
            <CgNotes />
            <span>Order History</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/ratings-and-reviews")}>
          <div>
            <IoStarOutline />
            <span>Ratings and Reviews</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div onClick={() => router.push("/seller/dashboard")}>
            <AiOutlineUserSwitch />
            <span>Switch to Seller Profile</span>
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
