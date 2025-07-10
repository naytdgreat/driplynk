import { setActiveOrderHistoryPage } from "@/redux/actions/uiActions";
import {
  selectActiveOrderHistoryPage,
  selectActiveOrder,
} from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";

const OrderInfo = () => {
  const dispatch = useDispatch();
  const activeOrder = useSelector(selectActiveOrder);
  const handleBack = () => {
    // Logic to handle going back to the order history page
    dispatch(setActiveOrderHistoryPage("orderHistory"));
  };

  const viewOrderItems = () => {
    dispatch(setActiveOrderHistoryPage("orderItems"));
  };

  return (
    <>
      <h4 className="tab-header">
        <img
          onClick={() => handleBack()}
          src="/images/icons/arrow-left-two.svg"
        />
        Order Information
      </h4>
      <div className="header-status">
        <h4>Status</h4>
        <span>
          <img src="/images/icons/ellipse-gray.svg" /> Pending Order
        </span>
      </div>
      <div className="order-card">
        <header>
          <h4>Order Information</h4>{" "}
          <span onClick={() => viewOrderItems()}>View cart</span>
        </header>
        <div>
          <span>SubTotal Product: </span> <strong>$900</strong>
        </div>
        <div>
          <span>Delivery Fee: </span> <strong>$900</strong>
        </div>
        <div>
          <span>Discount Amount: </span> <strong>$900</strong>
        </div>
        <hr />
        <div>
          <span>Total Amount: </span> <strong>$900</strong>
        </div>
      </div>
      <div className="order-card">
        <header>
          <h4>Delivery Address</h4>
        </header>
        <div>
          <span>Country: </span> <strong>Nigeria</strong>
        </div>
        <div>
          <span>State/Province/Area: </span> <strong>FCT Abuja</strong>
        </div>
        <div>
          <span>Street: </span> <strong>Corner Shop Karu</strong>
        </div>
        <div>
          <span>Zip Code: </span> <strong>900103AH</strong>
        </div>
      </div>
      <div className="header-status">
        <h4>ETA: 6 days</h4>
        <button>Track Order</button>
      </div>
      <div className="order-trail"></div>
    </>
  );
};

export default OrderInfo;
