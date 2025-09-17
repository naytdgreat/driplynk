import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@/hooks/useAuth";
import { cleanAndFormat } from "@/common/commonFunctions";
import { HiOutlineUser } from "react-icons/hi2";

const AccountDropdown = ({ onLogout }) => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const [display, setDisplay] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleDisplay = (e) => {
    e.stopPropagation(); // Stop event bubbling
    setDisplay(!display);
  };

  const dispatch = useDispatch();
  const activeNav = useSelector(selectActiveNav);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close if clicked outside both dropdown and button
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setDisplay(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className={activeNav === "profile" ? "active" : ""}>
      <HiOutlineUser ref={buttonRef} onClick={toggleDisplay} />
      {isAuthenticated ? (
        <div
          ref={dropdownRef}
          className={`account-drpdwn ${display ? "show" : ""}`}
        >
          <div className="head">
            <img
              src={
                isAuthenticated && user.avatar
                  ? user.avatar
                  : "/images/illustrations/avatar.png"
              }
              alt="avatar"
            />
            <div>
              <h4>{cleanAndFormat(user.name)}</h4>
              <span>{user.email}</span>
            </div>
          </div>
          <nav className="body">
            <span onClick={() => router.push("/profile")}>Profile</span>
            <span onClick={() => router.push("/settings")}>Settings</span>
            <span onClick={() => router.push("/information")}>Information</span>
            <span onClick={handleLogout}>Logout</span>
          </nav>
        </div>
      ) : (
        <div
          ref={dropdownRef}
          className={`account-drpdwn ${display ? "show" : ""}`}
        >
          <div className="head">
            <img src="/images/illustrations/avatar.png" alt="avatar" />
            <div>
              <h4>Guest</h4>
              <span>Login or create an account</span>
            </div>
          </div>
          <div style={{ padding: "20px" }} className="btn-group">
            <button onClick={() => router.push("/signup")}>Sigunp</button>
            <button onClick={() => router.push("/login")}>Login</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountDropdown;
