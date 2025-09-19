import { useState } from "react";
import Review from "./review";
import Backdrop from "../common/backdrop";
import Loader from "../loader";

const ProductReviewOverview = ({
  product_id,
  display,
  reviews,
  pagination,
  onLoadMore,
  onFilterChange,
  currentParams,
  loading,
}) => {
  const [sideFilter, setSideFilter] = useState(false);
  const [dateRange, setDateRange] = useState(currentParams.date_range);
  const [sort, setSort] = useState(currentParams.sort);

  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  const handleFilter = () => {
    onFilterChange({
      date_range: dateRange,
      sort: sort,
      page: 1, // Reset to first page when filters change
    });
    setSideFilter(false);
  };

  return (
    <>
      <div className="reviews-container">
        <header>
          <div>
            <strong>All Reviews</strong>
            <span>({pagination ? pagination.total : 0})</span>
          </div>
          <button onClick={toggleSideFilter}>
            <img src="/images/icons/filter.svg" /> Filter
          </button>
        </header>
        <div className={`reviews ${display}`}>
          {loading && reviews.length === 0 ? (
            <Loader />
          ) : reviews.length > 0 ? (
            reviews.map((review) => <Review key={review.id} data={review} />)
          ) : (
            "No reviews yet"
          )}
        </div>
        <div className="more">
          {pagination && pagination.has_next && (
            <button onClick={onLoadMore} disabled={loading}>
              {loading ? <Loader /> : "Load More Reviews"}
            </button>
          )}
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
              Date Range <span>(single-select)</span>
            </h4>
            <div className="select-options">
              <span
                onClick={() => setDateRange("last_7_days")}
                className={dateRange === "last_7_days" ? "active" : ""}
              >
                Last 7 days
              </span>
              <span
                onClick={() => setDateRange("last_30_days")}
                className={dateRange === "last_30_days" ? "active" : ""}
              >
                Last 30 days
              </span>
              <span
                onClick={() => setDateRange("last_3_months")}
                className={dateRange === "last_3_months" ? "active" : ""}
              >
                Last 3 months
              </span>
              <span
                onClick={() => setDateRange("last_12_months")}
                className={dateRange === "last_12_months" ? "active" : ""}
              >
                Last 12 months
              </span>
              <span
                onClick={() => setDateRange("last_2_years")}
                className={dateRange === "last_2_years" ? "active" : ""}
              >
                Last 2 years
              </span>
              <span
                onClick={() => setDateRange("all_time")}
                className={dateRange === "all_time" ? "active" : ""}
              >
                All time
              </span>
            </div>

            <h4>Order</h4>
            <div className="select-options">
              <span
                onClick={() => setSort("latest")}
                className={sort === "latest" ? "active" : ""}
              >
                Lastest to Oldest
              </span>
              <span
                onClick={() => setSort("oldest")}
                className={sort === "oldest" ? "active" : ""}
              >
                Oldest to Latest
              </span>
            </div>
          </div>
          <div className="buttons">
            <button onClick={handleFilter}>Apply Filter</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductReviewOverview;
