"use client";
import { useState } from "react";
import AccountDropdown from "./accountDropdown";

const Navigation = () => {
  const { acctDrpDisplay, setAcctDrpDisplay } = useState("show");
  const toggleAcctDrpDisplay = () => {
    setAcctDrpDisplay(acctDrpDisplay === "hide" ? "show" : "hide");
  };

  return (
    <div className="navigation">
      <div className="logo">
        <img src="/images/icons/driplynk-logo.svg" />
      </div>
      <nav className="links">
        <span className="active">Shop</span>
        <span>Men</span>
        <span>Women</span>
        <span>Kids</span>
      </nav>
      <div className="search-info">
        <div className="search-area">
          <form>
            <input type="text" placeholder="Search..." />
            <img src="/images/icons/search.svg" alt="" />
          </form>
        </div>
        <div className="info-area">
          <div>
            <img src="/images/icons/heart-line.svg" alt="" />
          </div>
          <div>
            <img src="/images/icons/notification-square.svg" alt="" />
            <div className=""></div>
          </div>
          <div>
            <img src="/images/icons/shopping-cart.svg" alt="" />
            <sup>4</sup>
          </div>
          <div>
            <img
              onClick={() => {
                toggleAcctDrpDisplay();
              }}
              src="/images/icons/user-nav.svg"
              alt=""
            />
            <AccountDropdown display={acctDrpDisplay} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
