"use client";
import { useState, useRef, useEffect } from "react";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNav } from "@/redux/actions/uiActions";

const NavNotifications = () => {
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
    <>
      <div className="">
        <img
          ref={buttonRef}
          onClick={toggleDisplay}
          src="/images/icons/notification-square.svg"
          alt=""
        />
        <div
          ref={dropdownRef}
          className={`notification-dropdown ${display ? "show" : ""} `}
        >
          <header>
            <h4>Notification</h4> <span>See all</span>
          </header>
          <div className="filters">
            <div>
              <span className="active">All</span>
              <span>Arrival</span>
              <span>Orders</span>
              <span>Discount</span>
              <span>Price Drops</span>
              <span>Latest</span>
              <span>Oldest</span>
            </div>
          </div>
          <div className="body">
            <h4>Today</h4>
            <div className="notifications">
              <div>
                <img src="/images/icons/user.svg" />
                <div>
                  <div className="timing">
                    <span>New Arrivals</span> <span>12:45 pm</span>
                  </div>
                  <div className="heading">
                    <h3>Nike Drops</h3> <img src="images/icons/online.svg" />
                  </div>
                  <p>Browse through fresh drops from your favourite brands</p>
                </div>
              </div>
              <div>
                <img src="/images/icons/user.svg" />
                <div>
                  <div className="timing">
                    <span>New Arrivals</span> <span>12:45 pm</span>
                  </div>
                  <div className="heading">
                    <h3>Nike Drops</h3> <img src="images/icons/online.svg" />
                  </div>
                  <p>Browse through fresh drops from your favourite brands</p>
                </div>
              </div>
              <div>
                <img src="/images/icons/user.svg" />
                <div>
                  <div className="timing">
                    <span>New Arrivals</span> <span>12:45 pm</span>
                  </div>
                  <div className="heading">
                    <h3>Nike Drops</h3> <img src="images/icons/offline.svg" />
                  </div>
                  <p>Browse through fresh drops from your favourite brands</p>
                </div>
              </div>
            </div>
          </div>
          <footer>
            <img src="/images/illustrations/avatar.png" alt="" />
            <div>
              <strong>Kevin Andrews</strong>
              <span>Kevinandrews@gmail.com</span>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default NavNotifications;
