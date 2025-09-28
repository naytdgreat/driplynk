import api from "@/api/api";
import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../ui/common/backdrop";
import InputTwo from "../ui/forms/inputTwo";
import CheckboxWithLabel from "../ui/forms/checkboxWithLabel";
import { BsJournalText } from "react-icons/bs";
import { RiCheckboxCircleFill } from "react-icons/ri";
import BadgeWithIcon from "../ui/common/badgeWithIcon";
import { IoInformationCircle, IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { TbPointFilled } from "react-icons/tb";
import { SlOptionsVertical } from "react-icons/sl";
import { FaRegCircle } from "react-icons/fa";
import {
  cleanAndFormat,
  formatToNumber,
  trimString,
} from "@/common/commonFunctions";
import Loader from "../ui/loader";
import BulletWithBg from "../ui/common/bulletWithBg";
import LoaderWithText from "../ui/loaderWithText";
import { IoIosCheckmarkCircle } from "react-icons/io";

const OrderInfoSideSeller = ({ orderId, onClose, refresh }) => {
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const { countries, countriesLoading, countriesError } = useCountries();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [order, setOrder] = useState(null);

  const toggleSideFilter = () => {
    if (updated) refresh();
    onClose();
  };

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/dashboard/payment/${orderId}`, {});
      const retrievedData = response?.data?.data || {};
      setOrder(retrievedData);
    } catch (error) {
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const [orderStep, setOrderStep] = useState([
    {
      status: "paid",
      action: "Process Order",
      description:
        "This means you have reviewed the order and have begun processing the order for shipping. Are you sure you want to continue?",
    },
    {
      status: "pending",
      action: "Ship Order",
      description:
        "This means you have begun shipping the order for delivery and it is enroute. Are you sure you want to continue?",
    },
    {
      status: "shipped",
      action: "Order Delivered",
      description:
        "This means you have shipped the order and have confirm delivery to customer. Are you sure you want to continue?",
    },
    { status: "delivered", action: "Order Delivered", description: "" },
  ]);

  const [processModal, setProcessModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [updated, setUpdated] = useState(false);

  const processOrder = async (step) => {
    //find next step action to perform
    try {
      setProcessing(true);
      const data = { order_id: orderId, status: orderStep[step].status };
      const response = await api.patch(`/retailer/delivery-status`, data);

      if (response.data.statusCode === 200) {
        addToast("Order status updated!", {
          type: "success",
          heading: "Success",
        });
        setProcessModal(false);
        fetchOrder();
        setUpdated(true);
      }
    } catch (error) {
      addToast("Failed update order status", {
        type: "error",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <div className={`side-filter show`}>
        <Backdrop />
        <div className="filter-container order">
          <header>
            <div className="order-head">
              <span>
                <BsJournalText />
              </span>
              <div>
                <h4>Order #{orderId}</h4>
                <span>Order Info</span>
              </div>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          {loading ? (
            <div className="body">
              <Loader />
            </div>
          ) : order ? (
            <div className="body">
              <div className="orderinfo-items">
                <h5>Items</h5>
                <div>
                  {order.retailers &&
                    order.retailers
                      .flatMap((retailer) => retailer.items)
                      .map((item, index) => (
                        <div key={index}>
                          <div>
                            <img src={item.images.main_image} alt="Product" />
                            <div className="info">
                              <h5>
                                {trimString(item.product_name, 25)}{" "}
                                <span>({item.color})</span>
                              </h5>
                              <span>{cleanAndFormat(item.style)}</span>
                            </div>
                          </div>
                          <span>{item.quantity}pcs</span>
                          <span>
                            ${formatToNumber(item.amounts.final_amount)}
                          </span>
                        </div>
                      ))}
                </div>
              </div>
              <div className="orderinfo-summary">
                <header>
                  <h5>Order Summary</h5>
                </header>
                <div>
                  <span>Customer Name:</span>
                  <span>{cleanAndFormat(order.customer.name)}</span>
                </div>
                <div>
                  <span>Email:</span>
                  <span className="email">{order.customer.email}</span>
                </div>
                <div>
                  <span>Street:</span>
                  <span>{order.order_info.delivery_address.street}</span>
                </div>
                <div>
                  <span>State/Province/Area:</span>
                  <span>{order.order_info.delivery_address.state}</span>
                </div>
                <div>
                  <span>Country:</span>
                  <span>{order.order_info.delivery_address.country}</span>
                </div>
              </div>
              <div className="track-order">
                <header>
                  {order.order_info.order_status === "paid" && (
                    <BulletWithBg
                      pointColor="rgba(0, 123, 255, 1)"
                      bgColor="rgba(229, 242, 255, 1)"
                      text={cleanAndFormat(order.order_info.order_status)}
                      bRadius="6px"
                    />
                  )}
                  {order.order_info.order_status === "pending" && (
                    <BulletWithBg
                      pointColor="rgba(251, 55, 72, 1)"
                      bgColor="rgba(255, 235, 236, 1)"
                      text={cleanAndFormat(order.order_info.order_status)}
                      bRadius="6px"
                    />
                  )}
                  {order.order_info.order_status === "delivered" && (
                    <BulletWithBg
                      pointColor="rgba(31, 193, 107, 1)"
                      bgColor="rgba(224, 250, 236, 1)"
                      text={cleanAndFormat(order.order_info.order_status)}
                      bRadius="6px"
                    />
                  )}
                  {order.order_info.order_status === "shipped" && (
                    <BulletWithBg
                      pointColor="rgba(31, 193, 107, 1)"
                      bgColor="rgba(224, 250, 236, 1)"
                      text={cleanAndFormat(order.order_info.order_status)}
                      bRadius="6px"
                    />
                  )}
                  <button
                    onClick={() => setProcessModal(true)}
                    disabled={order.order_info.order_status === "delivered"}
                  >
                    {
                      orderStep.find(
                        (step) => step.status === order.order_info.order_status
                      )?.action
                    }
                  </button>
                </header>
                <div>
                  <div
                    className={
                      0 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
                        <h5>Order Placed</h5>
                        <span>Order details have been received</span>
                      </div>
                      {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                      {0 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
                      1 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
                        <h5>Pending</h5>
                        <span>Payment is being confirmed</span>
                      </div>
                      {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                      {1 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
                        (step) => step.status === order.order_info.order_status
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
                        <h5>Shipped</h5>
                        <span>Order is on the way</span>
                      </div>
                      {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                      {2 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
                        (step) => step.status === order.order_info.order_status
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
                        <h5>Delivered</h5>
                        <span>Order has been delivered</span>
                      </div>
                      {/* <div>
                        <span>12:30 PM</span>
                      </div> */}
                      {3 <=
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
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
              <div className="orderinfo-summary">
                <header>
                  <h5>Payment</h5>
                  {order.order_info.payment_status === "failed" && (
                    <BadgeWithIcon
                      text={cleanAndFormat(order.order_info.payment_status)}
                      type="error"
                      color="rgba(251, 55, 72, 1)"
                      bRadius="6px"
                      icon={<MdError style={{ fontSize: "16px" }} />}
                    />
                  )}
                  {order.order_info.payment_status === "pending" && (
                    <BadgeWithIcon
                      text={cleanAndFormat(order.order_info.payment_status)}
                      type="warning"
                      color="rgba(255, 132, 71, 1)"
                      bRadius="6px"
                      icon={<IoWarning style={{ fontSize: "16px" }} />}
                    />
                  )}
                  {order.order_info.payment_status === "successful" && (
                    <BadgeWithIcon
                      text={cleanAndFormat(order.order_info.payment_status)}
                      type="success"
                      color="rgba(31, 193, 107, 1)"
                      bRadius="6px"
                      icon={
                        <RiCheckboxCircleFill style={{ fontSize: "16px" }} />
                      }
                    />
                  )}
                </header>
                <div>
                  <span>Subtotal Product:</span>
                  <span>${formatToNumber(order.order_summary.subtotal)}</span>
                </div>
                <div>
                  <span>Delivery Fee:</span>
                  <span>$0.00</span>
                </div>
                <div>
                  <span>Discount Amount:</span>
                  <span>
                    ${formatToNumber(order.order_summary.total_discount)}
                  </span>
                </div>
                <div>
                  <span>Total Amount:</span>
                  <span>
                    ${formatToNumber(order.order_summary.final_total)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="body">
              <p>Order information not found.</p>
            </div>
          )}
        </div>
      </div>

      {processModal && (
        <div
          style={{ position: "absolute", zIndex: "2010" }}
          className={`cart-remove show`}
        >
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="blue">
                    <IoInformationCircle />
                  </span>
                </div>
                <h4>
                  {
                    orderStep.find(
                      (step) => step.status === order.order_info.order_status
                    )?.action
                  }
                </h4>

                <div>
                  <p>
                    {
                      orderStep.find(
                        (step) => step.status === order.order_info.order_status
                      )?.description
                    }
                  </p>
                </div>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setProcessModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="blue"
                  onClick={() =>
                    processOrder(
                      orderStep.findIndex(
                        (step) => step.status === order.order_info.order_status
                      ) + 1
                    )
                  }
                >
                  {processing ? (
                    <LoaderWithText text={"Processing"} />
                  ) : (
                    "Continue"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default OrderInfoSideSeller;
