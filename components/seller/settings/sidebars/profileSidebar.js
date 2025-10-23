import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { TbUserEdit } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";
import { useEffect, useState } from "react";
import { IoWarning } from "react-icons/io5";
import { HiOutlineBadgeCheck } from "react-icons/hi";
import { AiOutlineUserSwitch } from "react-icons/ai";
import Backdrop from "../../../ui/common/backdrop";

const SellerProfileSidebar = () => {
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
      router.push("/seller-login");
    }
  }, [shouldRedirect, router]);

  return (
    <>
      <aside>
        <div
          onClick={() => router.push("/seller/settings/profile/edit-profile")}
        >
          <div>
            <TbUserEdit />
            <span>Edit Profile</span>
          </div>
          <GoChevronRight />
        </div>
        <div
          onClick={() => router.push("/seller/settings/profile/verification")}
        >
          <div>
            <HiOutlineBadgeCheck />
            <span>Verification</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/")}>
          <div>
            <AiOutlineUserSwitch />
            <span>Switch to customer Profile</span>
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

export default SellerProfileSidebar;
