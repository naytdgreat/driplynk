import api from "@/api/api";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loader from "../../loader";
import { FaRegCircle } from "react-icons/fa";
import { TbPointFilled } from "react-icons/tb";
import BulletWithBg from "../../common/bulletWithBg";
import { cleanAndFormat } from "@/common/commonFunctions";
import "../../../../src/styles/admin.css";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { useTranslations } from "next-intl";

const OrderInfo = ({ orderId }) => {
  const t = useTranslations("orderHistory");
  const [orderInfo, setOrderInfo] = useState({}); // Initialize as empty object
  const [loading, setLoading] = useState(false);

  const fetchOrderInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get(`/user/order/${orderId}`);
      const retrievedData = response?.data?.data || {};
      setOrderInfo(retrievedData);
    } catch (error) {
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

  const [orderStep, setOrderStep] = useState([
    { status: "paid", action: "Process Order" },
    { status: "pending", action: "Ship Order" },
    { status: "shipped", action: "Order Delivered" },
    { status: "delivered", action: "Order Delivered" },
  ]);

  return (
    <>
      <h4 className="tab-header">
        <Link href="/profile/order-history/">
          <img src="/images/icons/arrow-left-two.svg" alt="Back" />
        </Link>
        {t("orderInformation")}
      </h4>
      {loading ? (
        <Loader />
      ) : (
        <div>
          <div className="header-status">
            <h4>{t("status")}</h4>
            <span>
              <img src="/images/icons/ellipse-gray.svg" alt="Status" />
              {orderInfo?.order_status || "Status not available"}
            </span>
          </div>
          <div className="order-card">
            <header>
              <h4>{t("orderInformation")}</h4>{" "}
              {orderInfo?.items?.length !== 0 ? (
                <Link href={`/profile/order-history/${orderId}/view-cart`}>
                  {t("viewCart")}
                </Link>
              ) : (
                ""
              )}
            </header>
            <div>
              <span>{t("subTotal")}: </span>{" "}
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
              <span>{t("deliveryFee")}: </span>{" "}
              <strong>
                ${orderInfo?.items?.length !== 0 ? "0.00" : "0.00"}
              </strong>
            </div>
            <div>
              <span>{t("discountAmount")}: </span>{" "}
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
              <span>{t("totalAmount")}: </span>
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
                <h4>{t("deliveryAddress")}</h4>
              </header>
              <div>
                <span>{t("country")}: </span>
                <strong>{orderInfo.delivery_address.country}</strong>
              </div>
              <div>
                <span>{t("state")}: </span>
                <strong>{orderInfo.delivery_address.state}</strong>
              </div>
              <div>
                <span>{t("street")}: </span>
                <strong>{orderInfo.delivery_address.street}</strong>
              </div>
              <div>
                <span>{t("zipCode")}: </span>
                <strong>{orderInfo.delivery_address.zip_code}</strong>
              </div>
            </div>
          )}

          {orderInfo?.items?.length !== 0 ? (
            <div>
              {/* <div className="header-status">
                <h4>ETA: 6 days</h4>
                <button>Track Order</button>
              </div> */}
              <div className="order-trail">
                <div className="track-order">
                  <header>
                    {orderInfo.order_status === "paid" && (
                      <BulletWithBg
                        pointColor="rgba(0, 123, 255, 1)"
                        bgColor="rgba(229, 242, 255, 1)"
                        text={cleanAndFormat(orderInfo.order_status)}
                        bRadius="6px"
                      />
                    )}
                    {orderInfo.order_status === "pending" && (
                      <BulletWithBg
                        pointColor="rgba(251, 55, 72, 1)"
                        bgColor="rgba(255, 235, 236, 1)"
                        text={cleanAndFormat(orderInfo.order_status)}
                        bRadius="6px"
                      />
                    )}
                    {orderInfo.order_status === "delivered" && (
                      <BulletWithBg
                        pointColor="rgba(31, 193, 107, 1)"
                        bgColor="rgba(224, 250, 236, 1)"
                        text={cleanAndFormat(orderInfo.order_status)}
                        bRadius="6px"
                      />
                    )}
                    {orderInfo.order_status === "shipped" && (
                      <BulletWithBg
                        pointColor="rgba(31, 193, 107, 1)"
                        bgColor="rgba(224, 250, 236, 1)"
                        text={cleanAndFormat(orderInfo.order_status)}
                        bRadius="6px"
                      />
                    )}

                    <button>{t("trackOrder")}</button>
                  </header>
                  <div>
                    <div
                      className={
                        0 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        )
                          ? "current"
                          : ""
                      }
                    >
                      <div className="indicator">
                        <FaRegCircle />
                        <div>
                          <TbPointFilled />
                          <TbPointFilled />
                          <TbPointFilled />
                        </div>
                      </div>
                      <div className="info">
                        <div>
                          <h5>{t("orderPlaced")}</h5>
                          <span>{t("orderDetailsReceived")}</span>
                        </div>
                        <div>
                          {/* <span>12:30 PM</span> */}
                          {0 <=
                          orderStep.findIndex(
                            (step) => step.status === orderInfo.order_status
                          ) ? (
                            <IoIosCheckmarkCircle
                              style={{ color: "lightgreen", fontSize: "20px" }}
                            />
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        1 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        )
                          ? "current"
                          : ""
                      }
                    >
                      <div className="indicator">
                        <FaRegCircle />
                        <div>
                          <TbPointFilled />
                          <TbPointFilled />
                          <TbPointFilled />
                        </div>
                      </div>
                      <div className="info">
                        <div>
                          <h5>{t("pending")}</h5>
                          <span>{t("paymentBeingConfirmed")}</span>
                        </div>
                        {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                        {1 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        ) ? (
                          <IoIosCheckmarkCircle
                            style={{ color: "lightgreen", fontSize: "20px" }}
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                    <div
                      className={
                        2 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        )
                          ? "current"
                          : ""
                      }
                    >
                      <div className="indicator">
                        <FaRegCircle />
                        <div>
                          <TbPointFilled />
                          <TbPointFilled />
                          <TbPointFilled />
                        </div>
                      </div>
                      <div className="info">
                        <div>
                          <h5>{t("shipped")}</h5>
                          <span>{t("orderOnTheWay")}</span>
                        </div>
                        {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                        {2 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        ) ? (
                          <IoIosCheckmarkCircle
                            style={{ color: "lightgreen", fontSize: "20px" }}
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                    <div
                      className={
                        3 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        )
                          ? "current"
                          : ""
                      }
                    >
                      <div className="indicator">
                        <FaRegCircle />
                        <div>
                          <TbPointFilled />
                          <TbPointFilled />
                          <TbPointFilled />
                        </div>
                      </div>
                      <div className="info">
                        <div>
                          <h5>{t("delivered")}</h5>
                          <span>{t("orderDelivered")}</span>
                        </div>
                        {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                        {3 <=
                        orderStep.findIndex(
                          (step) => step.status === orderInfo.order_status
                        ) ? (
                          <IoIosCheckmarkCircle
                            style={{ color: "lightgreen", fontSize: "20px" }}
                          />
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
