"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Filter from "../../../components/ui/products/filter";
import Product from "../../../components/ui/products/product";
import Sort from "../../../components/ui/products/sort";
import "../../../src/styles/styles.css";

function useScreenSize() {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screenSize;
}

export default function Home() {
  const [filter, setFilter] = useState(false);
  const { width, height } = useScreenSize();
  console.log(width);
  const [four, setFour] = useState(false);
  const ref = useRef(null);
  const toggleFilter = () => {
    setFilter(filter ? false : true);
    setFour(filter && width > 1300 ? true : false);
  };

  //console.log(width);

  return (
    <div className="homepage">
      <Navigation />
      <div className="shop-header">
        <h2>Wishlist</h2>
        <div className="count-total">
          <div>
            <h2>
              10 <span>items</span>
            </h2>
          </div>
          <div>
            <h2>
              $600 <span>total</span>
            </h2>
          </div>
        </div>
        <div>
          <div className="toggle-filter">
            <span>Show filter</span>
            <img
              onClick={toggleFilter}
              src={
                filter
                  ? "/images/icons/toggle-on.png"
                  : "/images/icons/toggle-off.png"
              }
            />
          </div>
          <Sort />
        </div>
      </div>
      <div className="main">
        <aside className={`${filter ? "" : "off"}`}>
          <div className="filtering">
            <Filter name="Category" />
            <Filter name="Gender" />
            <Filter name="Price" />
            <Filter name="View" />
            <Filter name="Date Range" />
            <Filter name="Availability" />
          </div>
          <div className="filter-submit">
            <button>Apply Filter</button>
          </div>
        </aside>
        <div className="content">
          <div className={`product-list ${four ? "setfour" : ""}`}>
            <Product />
            <Product />
            <Product />
            <Product />
          </div>
          <div className="load-more"></div>
        </div>
      </div>
    </div>
  );
}
