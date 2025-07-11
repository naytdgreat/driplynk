import { useState } from "react";
import Review from "./review";
import Backdrop from "../common/backdrop";

const ProductReviewOverview = ({ display }) => {
  const [sideFilter, setSideFilter] = useState(false);

  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  return (
    <>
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
        <div className={`reviews ${display}`}>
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
    </>
  );
};

export default ProductReviewOverview;
