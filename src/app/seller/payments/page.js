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
import PaymentInfoSide from "../../../../components/admin/paymentInfo";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import SellerSidebar from "../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../components/seller/navigation/sellerNavigation";
import Loader from "../../../../components/ui/loader";

const PaymentsPage = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [paymentStatistics, setPaymentStatistics] = useState({
    totalSales: 0,
    totalPayments: 0,
    newPayments: 0,
    totalCustomers: 0,
    percentage_change: {
      total_sales: 0,
      total_payments: 0,
      new_payments: 0,
      total_customers: 0,
    },
  });

  const fetchPaymentStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/retailer/payments-statistics", {});
      const retrievedData = response?.data?.data || {};
      setPaymentStatistics({
        totalSales: retrievedData.total_sales,
        totalPayments: retrievedData.total_payment,
        newPayments: retrievedData.new_payment,
        totalCustomers: retrievedData.total_customers,
        percentage_change: {
          total_sales: retrievedData.percentage_change.total_sales,
          total_payments: retrievedData.percentage_change.total_payment,
          new_payments: retrievedData.percentage_change.new_payment,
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
    fetchPaymentStatistics();
  }, []);

  const [queryParams, setQueryParams] = useState({
    page: 1,
    order: "DESC",
  });

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/retailer/payments", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      setOrders(
        order
          ? sortResult(retrievedData.payments, sortBy, order)
          : retrievedData.payments
      );

      setOrders(retrievedData.payments);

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
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    console.log(sortBy, selSortBy);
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
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedAmounts, setSelectedAmounts] = useState(null);
  const [selectedDateRange, setSelectedDateRange] = useState(null);

  const [orderInfoDisplay, setOrderInfoDisplay] = useState(false);
  const handleOrderInfoDisplay = (orderId) => {
    setSelectedOrderId(orderId);
    setOrderInfoDisplay(true);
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

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      payment_status: selectedStatus,
      amount_min: selectedAmounts ? selectedAmounts.split("-")[0] : null,
      amount_max: selectedAmounts ? selectedAmounts.split("-")[1] : null,
      date_range: selectedDateRange,
    }));
  }, [selectedDateRange, selectedAmounts, selectedStatus]);

  const getExportFile = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/export-payments", {
        params: queryParams,
        responseType: "blob", // This is crucial for file downloads
      });

      // Get filename from Content-Disposition header or use default
      const contentDisposition = response.headers["content-disposition"];
      let filename = "payments-export.xlsx";

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      // Create blob from response
      const blob = new Blob([response.data]);

      // Create download link and trigger download
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();

      // Clean up
      window.URL.revokeObjectURL(url);
      document.body.removeChild(link);
    } catch (error) {
      console.error("Failed to fetch export file:", error);
      // Optional: Show error message to user
      return error;
    } finally {
      setLoading(false);
    }
  };

  const exportFile = () => {
    getExportFile();
  };

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>Payments</h2>
                <span>View and track payment history</span>
              </div>
            </div>
            {statsLoading ? (
              <Loader />
            ) : (
              <div className="summaries">
                <div>
                  <span className="top">Total Sales</span>
                  <h2>${formatToNumber(paymentStatistics.totalSales)}</h2>
                  <Badge
                    text={paymentStatistics.percentage_change.total_sales + "%"}
                    type={
                      paymentStatistics.percentage_change.total_sales > 0
                        ? "success"
                        : paymentStatistics.percentage_change.total_sales === 0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Total Payments</span>
                  <h2>${formatToNumber(paymentStatistics.totalPayments)}</h2>
                  <Badge
                    text={
                      paymentStatistics.percentage_change.total_payments + "%"
                    }
                    type={
                      paymentStatistics.percentage_change.total_payments > 0
                        ? "success"
                        : paymentStatistics.percentage_change.total_payments ===
                          0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">New Payments</span>
                  <h2>{paymentStatistics.newPayments}</h2>
                  <Badge
                    text={
                      paymentStatistics.percentage_change.new_payments + "%"
                    }
                    type={
                      paymentStatistics.percentage_change.new_payments > 0
                        ? "success"
                        : paymentStatistics.percentage_change.new_payments === 0
                        ? "warning"
                        : "danger"
                    }
                  />
                  <span className="stats-period">This month</span>
                </div>

                <div>
                  <span className="top">Total Customers</span>
                  <h2>{paymentStatistics.totalCustomers}</h2>
                  <Badge
                    text={
                      paymentStatistics.percentage_change.total_customers + "%"
                    }
                    type={
                      paymentStatistics.percentage_change.total_customers > 0
                        ? "success"
                        : paymentStatistics.percentage_change
                            .total_customers === 0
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
                        { value: "0-100", label: "$0 - $100" },
                        { value: "100-500", label: "$100 - $500" },
                        { value: "500-1000", label: "$500 - $1000" },
                        { value: "1000-5000", label: "$1000 - $5000" },
                        { value: "5000+", label: "$5000 & Above" },
                      ]}
                      value={selectedAmounts}
                      onChange={setSelectedAmounts}
                      placeholder="Amount"
                      searchable={false}
                    />

                    <CustomSelect
                      options={[
                        { value: "all", label: "All Statuses" },
                        { value: "paid", label: "Paid" },
                        { value: "failed", label: "Failed" },
                        { value: "pending", label: "Pending" },
                        { value: "successful", label: "Successful" },
                      ]}
                      value={selectedStatus}
                      onChange={setSelectedStatus}
                      placeholder="Status"
                      searchable={false}
                    />

                    <CustomSelect
                      options={[
                        { value: "last_7_days", label: "Last 7 days" },
                        { value: "last_30_days", label: "Last 30 days" },
                        { value: "last_3_months", label: "Last 3 months" },
                        { value: "last_12_months", label: "Last 12 months" },
                        { value: "last_2_years", label: "Last 2 years" },
                      ]}
                      value={selectedDateRange}
                      onChange={setSelectedDateRange}
                      placeholder="Date Range"
                      searchable={false}
                    />
                  </div>
                  <div className="btn-grp">
                    <button onClick={() => exportFile()}>
                      <HiOutlinePlusSmall /> Export
                    </button>
                  </div>
                </div>

                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <span>Payment ID</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("id")}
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
                          <span>Amount</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("amount")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Customer</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("customer_name")}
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
                        <td colSpan={6}>
                          <Loader />
                        </td>
                      </tr>
                    ) : orders.length > 0 ? (
                      orders.map((order) => {
                        const dateTime = order.date.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={order.order_id}>
                            <td width={"300px"}>
                              <div className="card-one">
                                <span>
                                  <BsJournalText />
                                </span>
                                <div>
                                  <h4>Order {order.order_id}</h4>
                                  <span>{order.user_email}</span>
                                </div>
                              </div>
                            </td>

                            <td>
                              {order.status === "failed" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {order.status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {order.status === "successful" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(order.status)}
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
                            <td>{formatDate(date)}</td>
                            <td>${formatToNumber(parseFloat(order.amount))}</td>

                            <td>{cleanAndFormat(order.customer_name)}</td>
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
                                onClick={() =>
                                  handleOrderInfoDisplay(order.order_id)
                                }
                              />
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr key={1}>
                        <td colSpan="6">No payments found</td>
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
        <PaymentInfoSide
          orderId={selectedOrderId}
          onClose={() => setOrderInfoDisplay(false)}
        />
      )}
    </div>
  );
};

export default PaymentsPage;
