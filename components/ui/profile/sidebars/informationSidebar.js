import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Backdrop from "../../common/backdrop";
import { IoDocumentTextOutline, IoWarning } from "react-icons/io5";
import { logoutUser } from "@/redux/actions/authActions";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { GoChevronRight } from "react-icons/go";
import { MdOutlineEmail } from "react-icons/md";
import { RiLogoutCircleRLine } from "react-icons/ri";

const InformationSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const handleContentChange = (content) => {
    dispatch(setActiveProfileContent(content));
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
        <div>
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

        <div>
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

export default InformationSidebar;
