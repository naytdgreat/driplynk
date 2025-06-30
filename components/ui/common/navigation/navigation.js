"use client";
import { useState, useEffect } from "react";
import AccountDropdown from "./accountDropdown";
import NavNotifications from "./navNotifications";
import { useRouter } from "next/navigation";

const Navigation = () => {
  const router = useRouter();
  const { acctDrpDisplay, setAcctDrpDisplay } = useState(false);
  const toggleAcctDrpDisplay = () => {
    setAcctDrpDisplay(acctDrpDisplay ? false : true);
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
          <NavNotifications />
          <div>
            <img
              onClick={() => router.push(`/carts`)}
              src="/images/icons/shopping-cart.svg"
              alt=""
            />
            <sup>4</sup>
          </div>

          <AccountDropdown />
        </div>
      </div>
    </div>
  );
};

export default Navigation;
