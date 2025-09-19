import api from "@/api/api";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loader from "../../loader";

const OrderInfo = ({ orderId }) => {
  const [orderInfo, setOrderInfo] = useState({}); // Initialize as empty object
  const [loading, setLoading] = useState(false);

  const fetchOrderInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get(`/user/order/${orderId}`);
      const retrievedData = response?.data?.data || {};
      setOrderInfo(retrievedData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) {
      // Only fetch if orderId exists
      fetchOrderInfo();
    }
  }, [orderId]); // Add orderId as dependency

  return (
    <>
      <h4 className="tab-header">
        <Link href="/profile/order-history/">
          <img src="/images/icons/arrow-left-two.svg" alt="Back" />
        </Link>
        Order Information
      </h4>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="header-status">
            <h4>Status</h4>
            <span>
              <img src="/images/icons/ellipse-gray.svg" alt="Status" />
              {orderInfo?.order_status || "Status not available"}
            </span>
          </div>
          <div className="order-card">
            <header>
              <h4>Order Information</h4>{" "}
              {orderInfo?.items?.length !== 0 ? (
                <Link href={`/profile/order-history/${orderId}/view-cart`}>
                  View cart
                </Link>
              ) : (
                ""
              )}
            </header>
            <div>
              <span>SubTotal Product: </span>{" "}
              <strong>
                $
                {orderInfo?.items?.length
                  ? orderInfo.items
                      .reduce(
                        (total, item) =>
                          total + item.original_price * item.quantity,
                        0
                      )
                      .toFixed(2) // Ensures 2 decimal places (e.g., 146.08)
                  : "0.00"}
              </strong>
            </div>
            <div>
              <span>Delivery Fee: </span>{" "}
              <strong>
                ${orderInfo?.items?.length !== 0 ? "0.00" : "0.00"}
              </strong>
            </div>
            <div>
              <span>Discount Amount: </span>{" "}
              <strong>
                $
                {orderInfo?.items?.length
                  ? (
                      orderInfo.items.reduce(
                        (total, item) =>
                          total + item.original_price * item.quantity,
                        0
                      ) -
                      orderInfo.items.reduce(
                        (total, item) =>
                          total + item.discount_price * item.quantity,
                        0
                      )
                    ).toFixed(2)
                  : "0.00"}
              </strong>
            </div>
            <hr />
            <div>
              <span>Total Amount: </span>
              <strong>
                $
                {orderInfo?.items?.length
                  ? orderInfo.items
                      .reduce(
                        (total, item) =>
                          total + item.discount_price * item.quantity,
                        0
                      )
                      .toFixed(2) // Ensures 2 decimal places (e.g., 146.08)
                  : "0.00"}
              </strong>
            </div>
          </div>
          {orderInfo.delivery_address && (
            <div className="order-card">
              <header>
                <h4>Delivery Address</h4>
              </header>
              <div>
                <span>Country: </span>
                <strong>{orderInfo.delivery_address.country}</strong>
              </div>
              <div>
                <span>State/Province/Area: </span>
                <strong>{orderInfo.delivery_address.state}</strong>
              </div>
              <div>
                <span>Street: </span>
                <strong>{orderInfo.delivery_address.street}</strong>
              </div>
              <div>
                <span>Zip Code: </span>
                <strong>{orderInfo.delivery_address.zip_code}</strong>
              </div>
            </div>
          )}

          {orderInfo?.items?.length !== 0 ? (
            <div>
              <div className="header-status">
                <h4>ETA: 6 days</h4>
                <button>Track Order</button>
              </div>
              <div className="order-trail"></div>
            </div>
          ) : (
            ""
          )}
        </div>
      )}
    </>
  );
};

export default OrderInfo;
