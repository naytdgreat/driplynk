import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import { logoutUser } from "@/redux/actions/authActions";

const AccountDropdown = (props) => {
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
  const switchTab = (selected) => {
    dispatch(setActiveProfileTab(selected));
    router.push(`/profile`);
  };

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
    <div>
      <img
        className={activeNav === "profile" ? "active" : ""}
        ref={buttonRef}
        onClick={toggleDisplay}
        src="/images/icons/user-nav.svg"
        alt=""
      />
      <div
        ref={dropdownRef}
        className={`account-drpdwn ${display ? "show" : ""}`}
      >
        <div className="head">
          <img src="/images/illustrations/avatar.png" alt="avatar" />
          <div>
            <h4>Kevin Andrews</h4>
            <span>kevinandrews@gmail.com</span>
          </div>
        </div>
        <nav className="body">
          <span onClick={() => switchTab("profile")}>Profile</span>
          <span onClick={() => switchTab("settings")}>Settings</span>
          <span onClick={() => switchTab("information")}>Information</span>
          <span onClick={handleLogout}>Logout</span>
        </nav>
      </div>
    </div>
  );
};

export default AccountDropdown;
