"use client";
import { useState, useEffect } from "react";
import AccountDropdown from "./accountDropdown";
import NavNotifications from "./navNotifications";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNav } from "@/redux/actions/uiActions";
import LoginModal from "../loginModal";
import { useAuth } from "@/hooks/useAuth";

const Navigation = () => {
  const pathname = usePathname(); // e.g., "/products"
  const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const { acctDrpDisplay, setAcctDrpDisplay } = useState(false);
  const toggleAcctDrpDisplay = () => {
    setAcctDrpDisplay(acctDrpDisplay ? false : true);
  };

  const dispatch = useDispatch();
  const activeNav = useSelector(selectActiveNav);

  const switchNav = (selected) => {
    console.log(isAuthenticated);
    if (!isAuthenticated) {
      setShowLoginModal(true);
      console.log(showLoginModal);
    } else {
      dispatch(setActiveNav(selected));
      router.push(`/${selected}`);
    }
  };

  return (
    <>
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
            {isAuthenticated && <NavNotifications />}

            <div onClick={() => switchNav("carts")}>
              <img
                className={activeNav === "carts" ? "active" : ""}
                src="/images/icons/shopping-cart.svg"
                alt=""
              />
              {/* <sup>4</sup> */}
            </div>

            <AccountDropdown />
          </div>
        </div>
      </div>
      {showLoginModal && (
        <LoginModal
          currentPath={currentPath}
          onToggle={() => setShowLoginModal(!showLoginModal)}
        />
      )}
    </>
  );
};

export default Navigation;
