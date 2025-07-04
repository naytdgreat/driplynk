import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const AccountDropdown = (props) => {
  const router = useRouter();
  const [display, setDisplay] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleDisplay = (e) => {
    e.stopPropagation(); // Stop event bubbling
    setDisplay(!display);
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

  return (
    <div>
      <img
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
          <span onClick={() => router.push(`/profile`)}>Profile</span>
          <span>Settings</span>
          <span>Information</span>
          <span>Logout</span>
        </nav>
      </div>
    </div>
  );
};

export default AccountDropdown;
