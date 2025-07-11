import { setActiveReviewPage } from "@/redux/actions/uiActions";
import { selectActiveReviewPage } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import ProductReviewOverview from "../../products/productReviewOverview";

const ProductReviews = () => {
  const dispatch = useDispatch();
  const activeReviewPage = useSelector(selectActiveReviewPage);
  const handleBack = () => {
    // Logic to handle going back to the order history page
    dispatch(setActiveReviewPage("orderItemsReview"));
  };
  return (
    <>
      <h4 className="tab-header">
        <img
          onClick={() => handleBack()}
          src="/images/icons/arrow-left-two.svg"
        />
        Reviews
      </h4>
      <div className="review-summary">
        <header>
          <h1>4.5</h1>
          <div>
            <div className="stars">
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
            </div>
            <span>Average Rating</span>
          </div>
        </header>
        <div className="ratings-breakdown">
          <div>
            <div>
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
            </div>
            <input
              disabled
              value={"4.5"}
              type="range"
              min="0"
              max="5"
              step="0.1"
            />
          </div>
          <div>
            <div>
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
            </div>
            <input disabled value={4} type="range" min="0" max="5" step="0.1" />
          </div>
          <div>
            <div>
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
            </div>
            <input
              disabled
              value={3.5}
              type="range"
              min="0"
              max="5"
              step="0.1"
            />
          </div>
          <div>
            <div>
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
            </div>
            <input disabled value={4} type="range" min="0" max="5" step="0.1" />
          </div>
          <div>
            <div>
              <img src="/images/icons/full-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
              <img src="/images/icons/empty-star.svg" alt="star icon" />
            </div>
            <input disabled value={2} type="range" min="0" max="5" step="0.1" />
          </div>
        </div>
      </div>
      <ProductReviewOverview display="two" />
    </>
  );
};

export default ProductReviews;
