import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { IoDocumentTextOutline, IoWarning } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import Backdrop from "../../../ui/common/backdrop";
import { logoutUser } from "@/redux/actions/authActions";
import { useEffect, useState } from "react";

const InformationSidebar = () => {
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

  const emailUs = () => {
    window.open("mailto:support@driplynk.com", "_blank");
  };

  return (
    <>
      <aside>
        <div onClick={() => router.push("/seller/settings/information/")}>
          <div>
            <IoIosInformationCircleOutline />
            <span>About DripLynk</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div>
            <IoDocumentTextOutline />
            <span>Help Documents</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => emailUs()}>
          <div>
            <MdOutlineEmail />
            <span>Email Us</span>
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

export default InformationSidebar;
