"use client";
import { useState, useRef, useEffect } from "react";

const BrandSort = (props) => {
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

  const handleSort = (data) => {
    props.onSort(data);
  };

  return (
    <div className="sorting">
      <div ref={buttonRef} onClick={toggleDisplay}>
        <span>Sort By</span>
        <img src="/images/icons/arrow-down.svg" />
      </div>

      <nav ref={dropdownRef} className={`${display ? "show" : ""} `}>
        <span onClick={() => handleSort({ order: "ASC", sort: "name" })}>
          A-Z
        </span>
        <span onClick={() => handleSort({ order: "DESC", sort: "name" })}>
          Z-A
        </span>
        {/* <span
          onClick={() => handleSort({ order: "ASC", sort: "favorite brands" })}
        >
          Favorite Brands
        </span> */}
      </nav>
    </div>
  );
};

export default BrandSort;
