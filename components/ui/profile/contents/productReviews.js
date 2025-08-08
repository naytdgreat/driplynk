import { setActiveReviewPage } from "@/redux/actions/uiActions";
import { selectActiveReviewPage } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import ProductReviewOverview from "../../products/productReviewOverview";
import Link from "next/link";
import ProductReviewSummary from "../../productReviewSummary";
import { useState, useEffect } from "react";
import { calculateAverageRating } from "@/common/commonFunctions";

async function getProductReviews(product_id, params = {}) {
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
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

const ProductReviews = ({ productId, orderId }) => {
  const dispatch = useDispatch();
  const activeReviewPage = useSelector(selectActiveReviewPage);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewSummary, setReviewSummary] = useState({});
  const [error, setError] = useState(false);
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
      const data = await getProductReviews(productId, params);
      const retrievedReviews = data?.data?.reviews || [];
      const retrievedSummary = data?.data?.rating_summary || {
        "1_star": 0,
        "2_star": 0,
        "3_star": 0,
        "4_star": 0,
        "5_star": 0,
      };

      const averageRating = calculateAverageRating(retrievedSummary);

      if (more) {
        setReviews((prevReviews) => [...prevReviews, ...retrievedReviews]);
      } else {
        setReviews(retrievedReviews);
      }

      setReviewSummary({
        distribution: {
          1: retrievedSummary["1_star"],
          2: retrievedSummary["2_star"],
          3: retrievedSummary["3_star"],
          4: retrievedSummary["4_star"],
          5: retrievedSummary["5_star"],
        },
        total: Object.values(retrievedSummary).reduce(
          (sum, count) => sum + count,
          0
        ),
      });

      setAverageRating(averageRating);
      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId, params]);

  const handleBack = () => {
    dispatch(setActiveReviewPage("orderItemsReview"));
  };

  const moreReviews = () => {
    if (pagination?.has_next) {
      setParams((prevParams) => ({
        ...prevParams,
        page: prevParams.page + 1,
      }));
    }
  };

  const handleFilterChange = (newParams) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
      page: 1, // Reset to first page when filters change
    }));
  };

  // Calculate review summary data
  // const reviewSummary = reviews.reduce(
  //   (acc, review) => {
  //     const rating = review.rating;
  //     acc.total += 1;
  //     acc.sum += rating;
  //     acc.distribution[rating] = (acc.distribution[rating] || 0) + 1;
  //     return acc;
  //   },
  //   { total: 0, sum: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } }
  // );

  // const averageRating =
  //   reviewSummary.total > 0
  //     ? (reviewSummary.sum / reviewSummary.total).toFixed(1)
  //     : "0.0";
  console.log(averageRating);

  return (
    <>
      <h4 className="tab-header">
        <Link href={`/profile/ratings-and-reviews/${orderId}`}>
          <img src="/images/icons/arrow-left-two.svg" alt="left arrow" />
        </Link>
        Reviews
      </h4>
      <ProductReviewSummary
        productId={productId}
        averageRating={averageRating}
        reviewDistribution={reviewSummary.distribution}
        totalReviews={reviewSummary.total}
      />
      <ProductReviewOverview
        product_id={productId}
        display="two"
        reviews={reviews}
        pagination={pagination}
        onLoadMore={moreReviews}
        onFilterChange={handleFilterChange}
        currentParams={params}
        loading={loading}
      />
    </>
  );
};

export default ProductReviews;
