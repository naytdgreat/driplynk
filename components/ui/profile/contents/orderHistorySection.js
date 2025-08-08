"use client";
import { selectActiveOrderHistoryPage } from "@/redux/selectors/uiSelectors";
import OrderHistory from "./orderHistory";
import { useSelector } from "react-redux";
import OrderInfo from "./orderInfo";
import OrderItems from "./orderItems";

const OrderHistorySection = () => {
  const activeOrderHistoryPage = useSelector(selectActiveOrderHistoryPage);

  return (
    <div>
      <OrderHistory />
    </div>
  );
};

export default OrderHistorySection;
