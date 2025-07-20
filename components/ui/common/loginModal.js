import { useEffect, useState } from "react";
import Backdrop from "./backdrop";
import { useRouter } from "next/navigation";

const LoginModal = ({ currentPath, onToggle }) => {
  const router = useRouter();
  const handleShowModal = () => {
    onToggle();
  };

  return (
    <div className={`cart-remove show`}>
      <Backdrop />
      <div style={{ left: "0px" }} className="action-container">
        <div className="action-modal">
          <header>
            <h4> Not Logged In</h4>{" "}
            <span onClick={() => handleShowModal()}>
              <img src="/images/icons/close.svg" />
            </span>
          </header>
          <div style={{ borderBottom: "none" }} className="body">
            <p style={{ textAlign: "left" }}>
              Click to login or create a new account
            </p>
          </div>
          <div className="btn-group">
            <button
              onClick={() => router.push(`/signup?prev_page=${currentPath} `)}
            >
              Signup
            </button>
            <button
              onClick={() => router.push(`/login?prev_page=${currentPath} `)}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
