"use client";
import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

const Sort = (props) => {
  const t = useTranslations("shopPage");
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
        <span>{t("sortBy")}</span>
        <img src="/images/icons/arrow-down.svg" />
      </div>

      <nav ref={dropdownRef} className={`${display ? "show" : ""} `}>
        <span onClick={() => handleSort({ order: "DESC", sort: "created_at" })}>
          {t("newArrivals")}
        </span>
        <span onClick={() => handleSort({ order: "DESC", sort: "price" })}>
          {t("priceHighToLow")}
        </span>
        <span onClick={() => handleSort({ order: "ASC", sort: "price" })}>
          {t("priceLowToHigh")}
        </span>
        {/* <span onClick={() => handleSort("latest")}>Top Sellers</span>
        <span onClick={() => handleSort("latest")}>Discounts</span> */}
      </nav>
    </div>
  );
};

export default Sort;
