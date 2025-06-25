"use client";
import { useState, useRef, useEffect } from "react";

const Sort = () => {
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
    <div className="sorting">
      <div ref={buttonRef} onClick={toggleDisplay}>
        <span>Sort By</span>
        <img src="/images/icons/arrow-down.svg" />
      </div>

      <nav ref={dropdownRef} className={`${display ? "show" : ""} `}>
        <span>New Arrivals</span>
        <span>Price: High-Low</span>
        <span>Price: Low-High</span>
        <span>Top Sellers</span>
        <span>Discounts</span>
      </nav>
    </div>
  );
};

export default Sort;
