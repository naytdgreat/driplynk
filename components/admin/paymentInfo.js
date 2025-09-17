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
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { TbPointFilled } from "react-icons/tb";
import { SlOptionsVertical } from "react-icons/sl";
import { FaRegCircle } from "react-icons/fa";
import { RiReceiptLine } from "react-icons/ri";
import {
  cleanAndFormat,
  convertTime,
  formatDate,
  formatToNumber,
  trimString,
} from "@/common/commonFunctions";
import Loader from "../ui/loader";

const PaymentInfoSide = ({ orderId, onClose }) => {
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
    onClose();
  };

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/dashboard/payment/${orderId}`, {});
      const retrievedData = response?.data?.data || {};
      setOrder(retrievedData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [orderId]);
  console.log(order);

  return (
    <>
      <div className={`side-filter show`}>
        <Backdrop />
        <div className="filter-container order">
          <header>
            <div className="order-head">
              <span>
                <RiReceiptLine />
              </span>
              <div>
                <h4>Order #{orderId}</h4>
                <span>Payment Info</span>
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
              <div className="orderinfo-summary">
                <header>
                  <h5>Status</h5>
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
              <div className="orderinfo-summary">
                <div>
                  <span>Gateway:</span>
                  <span>
                    <img src="/images/illustrations/stripe-logo2.png" />
                  </span>
                </div>
              </div>
              <div className="orderinfo-summary">
                <div>
                  <span>Date:</span>
                  <span>
                    {formatDate(order.order_info.created_at.substring(0, 10))}
                  </span>
                </div>
                <div>
                  <span>Time:</span>
                  <span>
                    {convertTime(order.order_info.created_at.substring(11))}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="body">
              <p>Payment information not found.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PaymentInfoSide;
