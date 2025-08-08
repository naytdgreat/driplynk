"use client";

import { selectActiveReviewPage } from "@/redux/selectors/uiSelectors";
import { useSelector } from "react-redux";
import ReviewHistory from "./reviewHistory";

const ReviewSection = () => {
  const activeReviewPage = useSelector(selectActiveReviewPage);

  return (
    <div>
      <ReviewHistory />
      {/* {activeReviewPage === "orderItemsReview" && <OrderItemsReview />}
      {activeReviewPage === "productReviews" && <ProductReviews />} */}
    </div>
  );
};

export default ReviewSection;
