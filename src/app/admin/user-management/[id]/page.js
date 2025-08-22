"use client";
import Link from "next/link";
import "../../../../styles/admin.css";
import { PiCalendarBlank, PiCubeLight } from "react-icons/pi";
import { BiExpandVertical, BiFontSize } from "react-icons/bi";
import { MdArrowForwardIos } from "react-icons/md";
import {
  RiCheckboxCircleFill,
  RiCheckLine,
  RiLayoutGridLine,
} from "react-icons/ri";
import { PiUsersThree } from "react-icons/pi";
import { CgLock, CgNotes } from "react-icons/cg";
import { RiReceiptLine } from "react-icons/ri";
import { RiMegaphoneLine } from "react-icons/ri";
import { RiSettings2Line } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { RiStarSmileLine } from "react-icons/ri";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { use, useEffect, useState } from "react";
import Badge from "../../../../../components/ui/common/badge";
import BulletText from "../../../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";
import { RiStore2Line } from "react-icons/ri";
import { RiExpandUpDownLine } from "react-icons/ri";
import BulletWithBg from "../../../../../components/ui/common/bulletWithBg";
import BadgeWithIcon from "../../../../../components/ui/common/badgeWithIcon";
import { PiIntersectThreeLight } from "react-icons/pi";
import { TbPointFilled } from "react-icons/tb";
import { BsJournalText } from "react-icons/bs";
import { FaRegCircle } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import { TbHanger } from "react-icons/tb";
import AdminNavigation from "../../../../../components/admin/navigation/adminNavigation";
import Progress from "../../../../../components/ui/common/progress";
import { SlOptionsVertical } from "react-icons/sl";
import TableOptions from "../../../../../components/admin/tableOptions";
import SelectOne from "../../../../../components/ui/forms/select";
import CustomSelect from "../../../../../components/ui/forms/select";
import Input from "../../../../../components/ui/forms/input";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import api from "@/api/api";
import { current } from "@reduxjs/toolkit";
import { ca } from "date-fns/locale";
import {
  cleanAndFormat,
  formatDate,
  formatToNumber,
  getStockLevel,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../../components/admin/pagination";
import AdminSidebar from "../../../../../components/admin/sidebar/sidebar";
import { HiInformationCircle } from "react-icons/hi2";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import OrderInfoSide from "../../../../../components/admin/orderInfoSide";

import { BsArrowLeft } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { HiCheckBadge } from "react-icons/hi2";
import { RiUser6Line } from "react-icons/ri";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FaBarcode } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { RiUserForbidLine } from "react-icons/ri";
import { RiDeleteBinLine } from "react-icons/ri";
import Backdrop from "../../../../../components/ui/common/backdrop";

const OrdersPage = ({ params }) => {
  const { id } = use(params);
  const userId = id;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [userLoading, setUserLoading] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [orderStatistics, setOrderStatistics] = useState({
    totalOrders: 0,
    newOrders: 0,
    deliveredOrders: 0,
    totalCustomers: 0,
    percentage_change: {
      total_orders: 0,
      new_orders: 0,
      delivered_orders: 0,
      total_customers: 0,
    },
  });

  const fetchUserDetails = async () => {
    try {
      setUserLoading(true);
      const response = await api.get(`/dashboard/user/${userId}`, {});
      const retrievedData = response?.data?.data?.user || {};
      const retrievedAddresses =
        response?.data?.data?.user?.user_preferences?.address || [];
      setUserInfo(retrievedData);
      setAddresses(retrievedAddresses);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setUserLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  console.log(userInfo);

  const fetchOrderStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/dashboard/order-statistics", {});
      const retrievedData = response?.data?.data || {};
      setOrderStatistics({
        totalOrders: retrievedData.total_orders,
        newOrders: retrievedData.new_orders,
        deliveredOrders: retrievedData.delivered_orders,
        totalCustomers: retrievedData.total_customers,
        percentage_change: {
          total_orders: retrievedData.percentage_change.total_orders,
          new_orders: retrievedData.percentage_change.new_orders,
          delivered_orders: retrievedData.percentage_change.delivered_orders,
          total_customers: retrievedData.percentage_change.total_customers,
        },
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderStatistics();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/dashboard/user-orders/${userId}`, {
        params: {
          page: currentPage,
        },
      });
      const retrievedData = response?.data?.data || [];
      setOrders(retrievedData.orders);
      const paginationData = {
        currentPage: retrievedData.pagination.current_page,
        total: retrievedData.pagination.total,
        hasNext: retrievedData.pagination.has_next,
        hasPrev: retrievedData.pagination.has_prev,
        perPage: retrievedData.pagination.per_page,
        offset: retrievedData.pagination.offset,
        totalPages: retrievedData.pagination.total_pages,
      };
      setPagination(paginationData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  const handleSort = () => {
    console.log("Sorting...");
  };
  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };
  const [selectedValue, setSelectedValue] = useState("");

  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [showDateRangeCalendar, setShowDateRangeCalendar] = useState(false);

  const handleDateRangeChange = (item) => {
    setState([item.selection]);
  };

  const toggleDateRangeCalendar = () => {
    setShowDateRangeCalendar(!showDateRangeCalendar);
  };

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [orderInfoDisplay, setOrderInfoDisplay] = useState(false);
  const handleOrderInfoDisplay = (orderId) => {
    setSelectedOrderId(orderId);
    setOrderInfoDisplay(true);
  };
  const [showUserSuspend, setShowUserSuspend] = useState(false);
  const suspendUser = () => {
    console.log("User Suspended");
  };

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <span>
                  <BsArrowLeft
                    style={{ cursor: "pointer" }}
                    onClick={() => router.push("/admin/user-management")}
                  />{" "}
                  Back to User Management
                </span>
                <h2>User Profile</h2>
              </div>
              <div className="right">
                <button className="danger-light">
                  <RiDeleteBinLine /> Delete User
                </button>
                <button
                  className="danger"
                  onClick={() => setShowUserSuspend(true)}
                >
                  <RiUserForbidLine /> Suspend User
                </button>
              </div>
            </div>
            {userLoading ? (
              <div>Loading</div>
            ) : userInfo ? (
              <div className="seller-profile">
                <div>
                  <div className="user-card">
                    <header style={{ marginBottom: "15px" }}>
                      <h4>General Information</h4>
                    </header>
                    <div className="user-summary">
                      <img
                        src={
                          userInfo.avatar
                            ? userInfo.avatar
                            : "/images/illustrations/avatar.png"
                        }
                        alt="User Avatar"
                      />
                      <div>
                        <h3>{cleanAndFormat(userInfo.name)}</h3>
                        <p>{userInfo.email}5</p>
                        {userInfo.status === "active" && (
                          <BadgeWithIcon
                            text={cleanAndFormat(userInfo.status)}
                            type="success"
                            color="rgba(31, 193, 107, 1)"
                            bRadius="6px"
                            icon={
                              <RiCheckboxCircleFill
                                style={{ fontSize: "16px" }}
                              />
                            }
                          />
                        )}
                        {userInfo.status === "pending" && (
                          <BadgeWithIcon
                            text={cleanAndFormat(userInfo.status)}
                            type="warning"
                            color="rgba(255, 132, 71, 1)"
                            bRadius="6px"
                            icon={<IoWarning style={{ fontSize: "16px" }} />}
                          />
                        )}
                      </div>
                    </div>
                    <div style={{ textAlign: "left" }} className="saved-info">
                      <div className="full">
                        <label>Name</label>
                        <div>
                          <RiUser6Line />
                          <span>{cleanAndFormat(userInfo.name)}</span>
                        </div>
                      </div>
                      <div className="full">
                        <label>Email</label>
                        <div>
                          <HiOutlineEnvelope />
                          <span>{userInfo.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="user-address">
                    <header style={{ marginBottom: "15px" }}>
                      <h4>Delivery Address</h4>
                    </header>
                    <div style={{ width: "100%" }} className="addresses">
                      <div className="address-group">
                        {addresses.length > 0
                          ? addresses.map((address, index) => (
                              <div key={`${address.address_name}-${index}`}>
                                <img src="/images/icons/location.svg" />
                                <div>
                                  <h4>
                                    {address.address_name}
                                    {address.default === true ? (
                                      <span>Default</span>
                                    ) : (
                                      ""
                                    )}
                                  </h4>
                                  <p>{`${address.street}, ${address.state}, ${address.zip_code}`}</p>
                                </div>
                              </div>
                            ))
                          : "No address added"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>No user information available</div>
            )}

            <div className="overview">
              <div style={{ border: "none", padding: "0" }} className={`full`}>
                <div className="invent-filters">
                  <div className="table-filters">
                    <form>
                      <Input
                        margin="0 0 0 0"
                        inputThumbnail="/images/icons/search.svg"
                        placeholder="Search..."
                      />
                    </form>

                    <CustomSelect
                      options={[
                        { value: "all", label: "All levels" },
                        { value: "low", label: "Low" },
                        { value: "limited", label: "Limited" },
                        { value: "high", label: "High" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Stock Level"
                      searchable={false}
                    />

                    <CustomSelect
                      options={[
                        { value: "all", label: "All Statuses" },
                        { value: "live", label: "Live" },
                        { value: "pending", label: "Pending" },
                        { value: "inactive", label: "Inactive" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Status"
                      searchable={false}
                    />
                  </div>
                  <div>
                    <CustomSelect
                      options={[
                        { value: "select", label: "select" },
                        { value: "select-all", label: "Select All" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Actions"
                      searchable={false}
                    />
                  </div>
                </div>

                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <span>Order Number</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("id")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Date & Time</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("date")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Payment</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("payment")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Amount</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("amount")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Status</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("status")}
                          />
                        </div>
                      </th>
                      {/* <th>
                          <div className="theader">
                            <span>Items</span>
                            <RiExpandUpDownLine
                              onClick={() => handleSort("price")}
                            />
                          </div>
                        </th>
                        <th>
                          <div className="theader">
                            <span>Time Left</span>
                            <RiExpandUpDownLine
                              onClick={() => handleSort("time_left")}
                            />
                          </div>
                        </th> */}
                      <td></td>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={5}>Loading orders...</td>
                      </tr>
                    ) : orders.length > 0 ? (
                      orders.map((order) => {
                        const dateTime = order.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={order.id}>
                            <td width={"300px"}>
                              <div className="card-one">
                                <span>
                                  <BsJournalText />
                                </span>
                                <div>
                                  <h4>Order {order.id}</h4>
                                  <span>{order.user_email}</span>
                                </div>
                              </div>
                            </td>
                            <td>{formatDate(date)}</td>
                            <td>
                              {order.payment_status === "failed" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.payment_status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {order.payment_status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.payment_status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {order.payment_status === "successful" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.payment_status)}
                                  type="success"
                                  color="rgba(31, 193, 107, 1)"
                                  bRadius="6px"
                                  icon={
                                    <RiCheckboxCircleFill
                                      style={{ fontSize: "16px" }}
                                    />
                                  }
                                />
                              )}
                            </td>
                            <td>
                              ${formatToNumber(parseFloat(order.total_amount))}
                            </td>

                            <td>
                              {order.order_status === "failed" && (
                                <BulletWithBg
                                  pointColor="rgba(251, 55, 72, 1)"
                                  bgColor="rgba(255, 235, 236, 1)"
                                  text={cleanAndFormat(order.order_status)}
                                  bRadius="6px"
                                />
                              )}
                              {order.order_status === "paid" && (
                                <BulletWithBg
                                  pointColor="rgba(31, 193, 107, 1)"
                                  bgColor="rgba(224, 250, 236, 1)"
                                  text={cleanAndFormat(order.order_status)}
                                  bRadius="6px"
                                />
                              )}
                              {order.order_status === "pending" && (
                                <BulletWithBg
                                  pointColor="rgba(255, 132, 71, 1)"
                                  bgColor="rgba(255, 241, 235, 1)"
                                  text={cleanAndFormat(order.order_status)}
                                  bRadius="6px"
                                />
                              )}
                              {order.order_status === "new_order" && (
                                <BulletWithBg
                                  pointColor="rgba(0, 123, 255, 1)"
                                  bgColor="rgba(229, 242, 255, 1)"
                                  text={cleanAndFormat(order.order_status)}
                                  bRadius="6px"
                                />
                              )}
                            </td>
                            {/* 
                              <td>
                                <span>
                                  {seller.kvk_number
                                    ? seller.kvk_number
                                    : "-------"}
                                </span>
                              </td>

                              <td>{seller.created_at}</td>

                              <td>
                                <span>
                                  Orders: {seller.total_orders} <br />
                                  products: {seller.total_products}
                                </span>
                              </td>  */}
                            <td>
                              <HiInformationCircle
                                onClick={() => handleOrderInfoDisplay(order.id)}
                              />
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8">No products found</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <Pagination
                  data={pagination}
                  onPageChange={(newPage) => {
                    setCurrentPage(newPage);
                  }}
                />
              </div>
            </div>
          </>
        </div>
      </main>
      {orderInfoDisplay && (
        <OrderInfoSide
          orderId={selectedOrderId}
          onClose={() => setOrderInfoDisplay(false)}
        />
      )}
      {showUserSuspend && (
        <div className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>Suspend User</h4>
                <span>
                  This is restrict User from being able use core features like
                  the Virtual Try-on, place orders and make payments on orders.
                  Are you sure you want to suspend selected User?
                </span>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowUserSuspend(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={suspendUser}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
