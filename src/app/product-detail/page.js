"use client";
import { useState } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";
import Review from "../../../components/ui/products/review";
import Product from "../../../components/ui/products/product";

const ProductDetailPage = () => {
  const [clotheSize, setClotheSize] = useState(null);
  const selectClotheSize = (selection) => {
    setClotheSize(selection);
  };
  const [activeTab, setActiveTab] = useState("reviews");

  const switchTab = (tab) => {
    if (tab === "reviews") {
      setActiveTab("reviews");
    } else if (tab === "style") {
      setActiveTab("style");
    } else if (tab === "similar") {
      setActiveTab("similar");
    }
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
            <div>
              <img src="/images/illustrations/hoodie-sample.png" />
            </div>
            <div>
              <img src="/images/illustrations/hoodie-sample.png" />
            </div>
            <div>
              <img src="/images/illustrations/hoodie-sample.png" />
            </div>
            <div>
              <img src="/images/illustrations/hoodie-sample.png" />
            </div>
          </div>
          <div className="selected-photo">
            <img src="/images/illustrations/hoodie-sample.png" />
            <div>
              <nav>
                <img src="/images/icons/arrow-left.svg" alt="arrow left" />
                <img src="/images/icons/arrow-right.svg" alt="arrow right" />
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
                <button>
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
    </div>
  );
};

export default ProductDetailPage;
