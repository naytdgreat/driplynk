"use client";
import { useState, useEffect } from "react";
import AccountDropdown from "./accountDropdown";
import NavNotifications from "./navNotifications";
import { useRouter } from "next/navigation";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNav } from "@/redux/actions/uiActions";

const Navigation = () => {
  const router = useRouter();
  const { acctDrpDisplay, setAcctDrpDisplay } = useState(false);
  const toggleAcctDrpDisplay = () => {
    setAcctDrpDisplay(acctDrpDisplay ? false : true);
  };
  const dispatch = useDispatch();
  const activeNav = useSelector(selectActiveNav);
  const switchNav = (selected) => {
    dispatch(setActiveNav(selected));
    router.push(`/${selected}`);
  };

  return (
    <div className="navigation">
      <div onClick={() => router.push(`/`)} className="logo">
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
          <div onClick={() => switchNav("wishlist")}>
            <img
              className={activeNav === "wishlist" ? "active" : ""}
              src="/images/icons/heart-line.svg"
              alt=""
            />
          </div>
          <NavNotifications />
          <div onClick={() => switchNav("carts")}>
            <img
              className={activeNav === "carts" ? "active" : ""}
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
