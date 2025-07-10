"use client";
import { setActiveOrderHistoryPage } from "@/redux/actions/uiActions";
import {
  selectActiveOrderHistoryPage,
  selectActiveOrder,
} from "@/redux/selectors/uiSelectors";
import OrderHistory from "./orderHistory";
import { useSelector } from "react-redux";
import OrderInfo from "./orderInfo";
import OrderItems from "./orderItems";

const OrderHistorySection = () => {
  const activeOrderHistoryPage = useSelector(selectActiveOrderHistoryPage);

  return (
    <div>
      {activeOrderHistoryPage === "orderHistory" && <OrderHistory />}
      {activeOrderHistoryPage === "orderInfo" && <OrderInfo />}
      {activeOrderHistoryPage === "orderItems" && <OrderItems />}
    </div>
  );
};

export default OrderHistorySection;
