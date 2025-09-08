"use client";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import LoginModal from "../loginModal";
import Notifications from "../../notifications";
import { LuBellDot } from "react-icons/lu";

const NavNotifications = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const [display, setDisplay] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleDisplay = (e) => {
    e.stopPropagation();
    setDisplay(!display);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <div className="nav-notifications">
        {/* <img
          ref={buttonRef}
          onClick={
            isAuthenticated ? toggleDisplay : () => setShowLoginModal(true)
          }
          src="/images/icons/notification-square.svg"
          alt="Notifications"
        /> */}
        <LuBellDot
          onClick={
            isAuthenticated ? toggleDisplay : () => setShowLoginModal(true)
          }
        />
        {isAuthenticated && display && (
          <div
            ref={dropdownRef}
            className={`notification-dropdown ${display ? "show" : ""}`}
          >
            <header>
              <h4>Notifications</h4>
              <Link href="/settings/notifications">See all</Link>
            </header>

            <Notifications />

            <footer>
              <img
                src={user?.avatar || "/images/illustrations/avatar.png"}
                alt="User"
              />
              <div>
                <strong>{user?.name || "User"}</strong>
                <span>{user?.email || ""}</span>
              </div>
            </footer>
          </div>
        )}
      </div>

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          redirectPath={currentPath}
        />
      )}
    </>
  );
};

export default NavNotifications;
