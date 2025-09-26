"use client";
import Link from "next/link";
import "../../../styles/admin.css";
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
import { useEffect, useState } from "react";
import Badge from "../../../../components/ui/common/badge";
import BulletText from "../../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";
import { RiStore2Line } from "react-icons/ri";
import { RiExpandUpDownLine } from "react-icons/ri";
import BulletWithBg from "../../../../components/ui/common/bulletWithBg";
import BadgeWithIcon from "../../../../components/ui/common/badgeWithIcon";
import { PiIntersectThreeLight } from "react-icons/pi";
import { TbPointFilled } from "react-icons/tb";
import { BsJournalText } from "react-icons/bs";
import { FaRegCircle } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import { TbHanger } from "react-icons/tb";
import AdminNavigation from "../../../../components/admin/navigation/adminNavigation";
import Progress from "../../../../components/ui/common/progress";
import { SlOptionsVertical } from "react-icons/sl";
import TableOptions from "../../../../components/admin/tableOptions";
import SelectOne from "../../../../components/ui/forms/select";
import CustomSelect from "../../../../components/ui/forms/select";
import Input from "../../../../components/ui/forms/input";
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
  sortResult,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../components/admin/pagination";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";
import { HiInformationCircle } from "react-icons/hi2";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import OrderInfoSide from "../../../../components/admin/orderInfoSide";
import { RxCross2 } from "react-icons/rx";
import { useForm } from "react-hook-form";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import SellerSidebar from "../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../components/seller/navigation/sellerNavigation";
import Loader from "../../../../components/ui/loader";
import OrderInfoSideSeller from "../../../../components/seller/orderInfoSide";
import LoaderWithText from "../../../../components/ui/loaderWithText";

const OrdersPage = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (user) {
      if (!user.roles.includes("retailer")) {
        permanentRedirect("/");
      }
    } else {
      permanentRedirect("/");
    }
  }, []);

  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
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
  const [queryParams, setQueryParams] = useState({
    page: 1,
    payment_status: "all",
    status: "all",
    limit: 10,
  });

  const fetchOrderStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/retailer/order-statistics", {});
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
      return error;
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderStatistics();
  }, []);

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/retailer/orders", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      setOrders(
        order
          ? sortResult(retrievedData.orders, sortBy, order)
          : retrievedData.orders
      );

      const paginationData = {
        currentPage: retrievedData.pagination.current_page,
        total: retrievedData.pagination.total,
        hasNext: retrievedData.pagination.has_next,
        hasPrev: retrievedData.pagination.has_prev,
        perPage: retrievedData.pagination.per_page,
        offset: retrievedData.pagination.offset,
        lastPage: retrievedData.pagination.last_page,
        totalPages: retrievedData.pagination.total_pages,
      };
      setPagination(paginationData);
    } catch (error) {
      if (error.response.data.statusCode === 404) {
        setOrders([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    if (sortBy === selSortBy) {
      setOrders(sortResult(orders, selSortBy, order));
      setSortBy(selSortBy);
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setOrders(sortResult(orders, selSortBy, "asc"));
      setSortBy(selSortBy);
      setOrder("desc");
    }
  };

  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const handleSearch = (data) => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      search: data.search,
    }));
  };

  const [range, setRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);

  const [showDateRangeCalendar, setShowDateRangeCalendar] = useState(false);
  const handleDateRangeChange = (item) => {
    setRange([item.selection]);
  };

  const toggleDateRangeCalendar = () => {
    setShowDateRangeCalendar(!showDateRangeCalendar);
  };

  const resetDateRange = () => {
    setRange([
      {
        startDate: null,
        endDate: null,
        key: "selection",
      },
    ]);
    // Also update query params if needed
    setQueryParams((prevParams) => ({
      ...prevParams,
      date_from: null,
      date_to: null,
    }));
  };

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [orderInfoDisplay, setOrderInfoDisplay] = useState(false);
  const handleOrderInfoDisplay = (orderId) => {
    setSelectedOrderId(orderId);
    setOrderInfoDisplay(true);
  };
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      status: selectedStatus,
      date_from: range[0]?.startDate
        ? format(range[0].startDate, "yyyy-MM-dd")
        : null,
      date_to: range[0]?.endDate
        ? format(range[0].endDate, "yyyy-MM-dd")
        : null,
    }));
  }, [selectedStatus, range]);

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>Orders</h2>
                <span>Manage and keep track of your sellers</span>
              </div>
            </div>
            {statsLoading ? (
              <Loader />
            ) : (
              <div className="summaries">
                <div>
                  <span className="top">Total Orders</span>
                  <h2>{orderStatistics.totalOrders}</h2>
                  <Badge
                    text={orderStatistics.percentage_change.total_orders + "%"}
                    type={
                      orderStatistics.percentage_change.total_orders > 0
                        ? "success"
                        : orderStatistics.percentage_change.total_orders === 0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">New Orders</span>
                  <h2>{orderStatistics.newOrders}</h2>
                  <Badge
                    text={orderStatistics.percentage_change.new_orders + "%"}
                    type={
                      orderStatistics.percentage_change.new_orders > 0
                        ? "success"
                        : orderStatistics.percentage_change.new_orders === 0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Delivered Orders</span>
                  <h2>{orderStatistics.deliveredOrders}</h2>
                  <Badge
                    text={
                      orderStatistics.percentage_change.delivered_orders + "%"
                    }
                    type={
                      orderStatistics.percentage_change.delivered_orders > 0
                        ? "success"
                        : orderStatistics.percentage_change.delivered_orders ===
                          0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Total Customers</span>
                  <h2>{orderStatistics.totalCustomers}</h2>
                  <Badge
                    text={
                      orderStatistics.percentage_change.total_customers + "%"
                    }
                    type={
                      orderStatistics.percentage_change.total_customers > 0
                        ? "success"
                        : orderStatistics.percentage_change.total_customers ===
                          0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">All time</span>
                </div>
              </div>
            )}
            <div className="overview">
              <div style={{ border: "none", padding: "0" }} className={`full`}>
                <div className="invent-filters">
                  <div className="table-filters">
                    <form onSubmit={handleSubmit(handleSearch)}>
                      <Input
                        margin="0 0 0 0"
                        inputThumbnail="/images/icons/search.svg"
                        placeholder="Search..."
                        errors={errors.search}
                        {...register("search", {})}
                      />
                    </form>

                    <CustomSelect
                      options={[
                        { value: "pending", label: "Pending" },
                        { value: "paid", label: "Paid" },
                        { value: "failing", label: "Failed" },
                        { value: "completed", label: "Completed" },
                        { value: "cancelled", label: "Cancelled" },
                      ]}
                      value={selectedStatus}
                      onChange={setSelectedStatus}
                      placeholder="Status"
                      searchable={false}
                    />

                    <div className="date-range-container">
                      <button
                        className="date-range-button"
                        onClick={toggleDateRangeCalendar}
                      >
                        {range[0]?.startDate ? (
                          <>
                            {`${format(
                              range[0].startDate,
                              "MMM dd, yyyy"
                            )} - ${format(range[0].endDate, "MMM dd, yyyy")}`}
                            <RxCross2
                              className="cancel-icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                resetDateRange();
                              }}
                            />
                          </>
                        ) : (
                          <>
                            Date
                            <CiCalendar />
                          </>
                        )}
                      </button>
                      {showDateRangeCalendar && (
                        <div className="date-range-calendar">
                          <DateRange
                            editableDateInputs={true}
                            onChange={handleDateRangeChange}
                            moveRangeOnFirstSelection={false}
                            ranges={range}
                          />
                        </div>
                      )}
                    </div>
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
                            onClick={() => handleSort("created_at")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Payment</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("payment_status")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Amount</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("total_amount")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Status</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("order_status")}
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
                        <td colSpan={5}>
                          <Loader />
                        </td>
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
                              {order.order_status === "delivered" && (
                                <BulletWithBg
                                  pointColor="rgba(31, 193, 107, 1)"
                                  bgColor="rgba(224, 250, 236, 1)"
                                  text={cleanAndFormat(order.order_status)}
                                  bRadius="6px"
                                />
                              )}
                              {order.order_status === "shipped" && (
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
                              {order.order_status === "paid" && (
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
                        <td colSpan="8">No orders found</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <Pagination
                  data={pagination}
                  onPageChange={(newPage) => {
                    setQueryParams((prevParams) => ({
                      ...prevParams,
                      page: newPage,
                    }));
                  }}
                />
              </div>
            </div>
          </>
        </div>
      </main>
      {orderInfoDisplay && (
        <OrderInfoSideSeller
          orderId={selectedOrderId}
          onClose={() => setOrderInfoDisplay(false)}
          refresh={() => fetchOrders()}
        />
      )}
    </div>
  );
};

export default OrdersPage;
