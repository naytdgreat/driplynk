import { useEffect, useState } from "react";
import Review from "./review";
import Backdrop from "../common/backdrop";

async function getProductReviews(product_id, params) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/reviews/${product_id}${queryString ? `?${queryString}` : ""}`
    );

    // if (!response.ok) {
    //   throw new Error("Failed to fetch products");
    // }
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
    //return error;
  }
}

const ProductReviewOverview = ({ product_id, display }) => {
  const [sideFilter, setSideFilter] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);

  const [params, setParams] = useState({
    date_range: "all_time",
    sort: "latest",
    page: 1,
    limit: 6,
  });

  const fetchReviews = async (more = false) => {
    try {
      setLoading(true);
      const data = await getProductReviews(product_id, params);
      const retrievedReviews = data?.data?.reviews || [];

      if (more) {
        setReviews((prevReviews) => [...prevReviews, ...retrievedReviews]);
      } else {
        setReviews(retrievedReviews);
      }

      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [product_id, params]); // Add dependencies here

  console.log(reviews);

  const moreReviews = () => {
    if (pagination?.has_next) {
      setParams((prevParams) => ({
        ...prevParams,
        page: prevParams.page + 1,
      }));
    }
  };

  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  const [dateRange, setDateRange] = useState("all_time");
  const [sort, setSort] = useState("latest");

  const handleFilter = () => {
    params.date_range = dateRange;
    params.sort = sort;
    fetchReviews();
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
          {reviews.length > 0
            ? reviews.map((review) => <Review key={review.id} data={review} />)
            : "No reviews yet"}
        </div>
        <div className="more">
          {pagination && pagination.has_next && (
            <button onClick={() => moreReviews()}>Load More Reviews</button>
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
            {/* <h4>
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
            </div> */}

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
            <button onClick={() => handleFilter()}>Apply Filter</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductReviewOverview;
