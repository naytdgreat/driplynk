"use client";
import { useState } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";
import Review from "../../../components/ui/products/review";
import Product from "../../../components/ui/products/product";
import Backdrop from "../../../components/ui/common/backdrop";

const ProductDetailPage = () => {
  const [clotheSize, setClotheSize] = useState(null);
  const selectClotheSize = (selection) => {
    setClotheSize(selection);
  };
  const [activeTab, setActiveTab] = useState("reviews");
  const [descDisplay, setDescDisplay] = useState(false);

  const toggleDescDisplay = () => {
    setDescDisplay(!descDisplay);
  };

  const switchTab = (tab) => {
    if (tab === "reviews") {
      setActiveTab("reviews");
    } else if (tab === "style") {
      setActiveTab("style");
    } else if (tab === "similar") {
      setActiveTab("similar");
    }
  };

  const [sideFilter, setSideFilter] = useState(false);

  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  const images = [
    "/images/illustrations/login-banner.jpg",
    "/images/illustrations/hoodie-sample.png",
    "/images/illustrations/hoodie-sample.png",
    "/images/illustrations/hoodie-sample.png",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const slideTo = (newIndex, dir) => {
    if (isAnimating || newIndex === currentIndex) return;

    setIsAnimating(true);
    setDirection(dir);

    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsAnimating(false);
      setDirection(null);
    }, 300); // Match this with your CSS animation duration
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    slideTo(nextIndex, "right");
  };

  const goToPrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    slideTo(prevIndex, "left");
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span>Shop</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>New Arrivals</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>Nike Tech Hoodie</span>
          </div>
        </div>
      </div>
      <div className="product-detail">
        <div className="illustration">
          <div className="list">
            {images.map((src, index) => (
              <div
                key={index}
                onClick={() =>
                  slideTo(index, index > currentIndex ? "right" : "left")
                }
                className={currentIndex === index ? "active" : ""}
              >
                <img src={src} alt={`thumb-${index}`} />
              </div>
            ))}
          </div>

          <div className="selected-photo">
            <div className="selected-photo-container">
              <img
                src={images[currentIndex]}
                alt="Selected"
                className={`sliding-image ${
                  direction === "left"
                    ? "slide-left"
                    : direction === "right"
                    ? "slide-right"
                    : ""
                }`}
              />
            </div>
            <div className="navg">
              <nav>
                <img
                  src="/images/icons/arrow-left.svg"
                  alt="arrow left"
                  onClick={goToPrev}
                  style={{ cursor: "pointer" }}
                />
                <img
                  src="/images/icons/arrow-right.svg"
                  alt="arrow right"
                  onClick={goToNext}
                  style={{ cursor: "pointer" }}
                />
              </nav>
            </div>
          </div>
        </div>
        <div className="description">
          <div className="top">
            <span>Nike</span>
            <h3>Nike Tech Hoodie</h3>
            <div>
              <span className="price">$300.00</span>
              <span className="old-price">$450.00</span>
            </div>
          </div>
          <div className="variants">
            <h5>Colors</h5>
            <span>Winter White</span>
            <div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
              <div>
                <img
                  src="/images/illustrations/hoodie-sample.png"
                  alt="variant"
                />
              </div>
            </div>
          </div>
          <div className="sizes">
            <div className="sec-header">
              <div>
                <strong>Sizes</strong>
              </div>
              <div>
                <span>View sample</span>
              </div>
            </div>
            <div className="object-sizes">
              <span
                className={clotheSize === "3XS" ? "active" : ""}
                onClick={() => selectClotheSize("3XS")}
              >
                3XS
              </span>
              <span
                className={clotheSize === "2XS" ? "active" : ""}
                onClick={() => selectClotheSize("2XS")}
              >
                2XS
              </span>
              <span
                className={clotheSize === "XS" ? "active" : ""}
                onClick={() => selectClotheSize("XS")}
              >
                XS
              </span>
              <span
                className={clotheSize === "S" ? "active" : ""}
                onClick={() => selectClotheSize("S")}
              >
                S
              </span>
              <span
                className={clotheSize === "M" ? "active" : ""}
                onClick={() => selectClotheSize("M")}
              >
                M
              </span>
              <span
                className={clotheSize === "L" ? "active" : ""}
                onClick={() => selectClotheSize("L")}
              >
                L
              </span>
              <span
                className={clotheSize === "XL" ? "active" : ""}
                onClick={() => selectClotheSize("XL")}
              >
                XL
              </span>
              <span
                className={clotheSize === "2" ? "active" : ""}
                onClick={() => selectClotheSize("2")}
              >
                2
              </span>
              <span
                className={clotheSize === "3XL" ? "active" : ""}
                onClick={() => selectClotheSize("3XL")}
              >
                3XL
              </span>
              <span
                className={clotheSize === "4XL" ? "active" : ""}
                onClick={() => selectClotheSize("4XL")}
              >
                4XL
              </span>
            </div>
          </div>
          <div className="buttons">
            <button>
              Add to wishlist <img src="/images/icons/heart-line.svg" />
            </button>
            <button className="active">Add to Cart(0)</button>
          </div>
          <div className="desc">
            <span onClick={toggleDescDisplay}>Item Description</span>
            <img src="/images/icons/information-diamond.svg" />
          </div>
        </div>
      </div>
      <div className="details-tabs">
        <div className="tabs">
          <div
            onClick={() => switchTab("reviews")}
            className={activeTab === "reviews" ? "active" : ""}
          >
            Rating and Reviews
          </div>
          <div
            onClick={() => switchTab("style")}
            className={activeTab === "style" ? "active" : ""}
          >
            How to style
          </div>
          <div
            onClick={() => switchTab("similar")}
            className={activeTab === "similar" ? "active" : ""}
          >
            Similar Products
          </div>
        </div>
        <div className="content">
          {activeTab === "reviews" && (
            <div className="reviews-container">
              <header>
                <div>
                  <strong>All Reviews</strong>
                  <span>(3.6K)</span>
                </div>
                <button onClick={toggleSideFilter}>
                  <img src="/images/icons/filter.svg" /> Filter
                </button>
              </header>
              <div className="reviews">
                <Review />
                <Review />
                <Review />
                <Review />
                <Review />
                <Review />
              </div>
              <div className="more">
                <button>Load More Reviews</button>
              </div>
            </div>
          )}
          {activeTab === "style" && (
            <div className="product-listing">
              <Product />
              <Product />
              <Product />
              <Product />
              <Product />
            </div>
          )}
          {activeTab === "similar" && (
            <div className="product-listing">
              <Product />
              <Product />
              <Product />
            </div>
          )}
        </div>
      </div>
      <div className={`desc-div ${descDisplay ? "show" : ""}`}>
        <Backdrop />
        <div className="modal-container">
          <div className="modal">
            <header>
              <h4>Item Description</h4>
              <img
                onClick={toggleDescDisplay}
                className="close"
                src="/images/icons/close.svg"
              />
            </header>
            <div className="content-wrapper">
              <div className="body">
                This structured French terry hoodie feels relaxed through the
                body for easy movement while distressed details and a vintage
                wash add a broken-in feel.
                <h4>Product Details</h4>
                <ul>
                  <li>Dropped shoulders</li>
                  <li>Pouch pocket</li>
                  <li>88% cotton/12% polyester</li>
                  <li>Machine Wash</li>
                  <li>Imported</li>
                  <li>Shown: Black/Black</li>
                  <li>Style: IBB8749-010</li>
                </ul>
                Product Details shoulders Pouch pocket 88% cotton/12% polyester
                Machine wash Imported Shown: Black/Black Style: IB8749-010 This
                structured French terry hoodie feels relaxed through the body
                for easy movement while distressed details and a vintage wash
                add a broken-in feel.
                <h4>Product Details</h4>
                <ul>
                  <li>Dropped shoulders</li>
                  <li>Pouch pocket</li>
                  <li>88% cotton/12% polyester</li>
                  <li>Machine Wash</li>
                  <li>Imported</li>
                  <li>Shown: Black/Black</li>
                  <li>Style: IBB8749-010</li>
                </ul>
                Product Details shoulders Pouch pocket 88% cotton/12% polyester
                Machine wash Imported Shown: Black/Black Style: IB8749-010
                <ul>
                  <li>Dropped shoulders</li>
                  <li>Pouch pocket</li>
                  <li>88% cotton/12% polyester</li>
                  <li>Machine Wash</li>
                  <li>Imported</li>
                  <li>Shown: Black/Black</li>
                  <li>Style: IBB8749-010</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`side-filter ${sideFilter ? "show" : ""}`}>
        <Backdrop />
        <div className="filter-container">
          <header>
            <div>
              <h3>Filter</h3>
              <span>Select filters to sort by</span>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          <div className="body">
            <h4>
              Rating <span>(multi-select)</span>
            </h4>
            <div className="star-div">
              <div className="stars">
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
              </div>
              <div className="stars">
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
              </div>
              <div className="stars">
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
              </div>
              <div className="stars">
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/empty-star.svg" alt="star" />
              </div>
              <div className="stars">
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
                <img src="/images/icons/full-star.svg" alt="star" />
              </div>
            </div>

            <h4>
              Date Range <span>(single-select)</span>
            </h4>
            <div className="select-options">
              <span>Last 7 days</span>
              <span>Last 30 days</span>
              <span>Last 3 months</span>
              <span>Last 12 months</span>
              <span>Last 2 years</span>
              <span>All</span>
            </div>

            <h4>Order</h4>
            <div className="select-options">
              <span>Lastest to Oldest</span>
              <span>Oldest to Latest</span>
            </div>
          </div>
          <div className="buttons">
            <button disabled>Apply Filter</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
