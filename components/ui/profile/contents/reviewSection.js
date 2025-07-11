"use client";

import { selectActiveReviewPage } from "@/redux/selectors/uiSelectors";
import { useSelector } from "react-redux";
import OrderInfo from "./orderInfo";
import OrderItems from "./orderItems";
import ReviewHistory from "./reviewHistory";
import OrderItemsReview from "./orderItemsReview";
import ProductReviews from "./productReviews";

const ReviewSection = () => {
  const activeReviewPage = useSelector(selectActiveReviewPage);

  return (
    <div>
      {activeReviewPage === "reviewHistory" && <ReviewHistory />}
      {activeReviewPage === "orderItemsReview" && <OrderItemsReview />}
      {activeReviewPage === "productReviews" && <ProductReviews />}
    </div>
  );
};

export default ReviewSection;
