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
  formatToNumber,
  getStockLevel,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../components/admin/pagination";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";

const OrdersPage = () => {
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [sellerStatistics, setSellerStatistics] = useState({
    totalSellers: 0,
    verifiedSellers: 0,
    unverifiedSellers: 0,
    pendingSellers: 0,
  });

  const fetchSellerStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/dashboard/seller-stats", {});
      const retrievedData = response?.data?.data || {};
      setSellerStatistics({
        totalSellers: retrievedData.total_sellers,
        verifiedSellers: retrievedData.verified_sellers,
        unverifiedSellers: retrievedData.unverified_sellers,
        pendingSellers: retrievedData.pending_sellers,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerStatistics();
  }, []);
  console.log(sellerStatistics);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/orders", {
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

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>Sellers List</h2>
                <span>Manage and keep track of your sellers</span>
              </div>
              <button>
                <HiOutlinePlusSmall /> Add Seller
              </button>
            </div>
            {statsLoading ? (
              <div>Loading stats...</div>
            ) : (
              <div className="summaries">
                <div>
                  <span className="top">Total Sellers</span>
                  <h2>{sellerStatistics.totalSellers}</h2>
                </div>
                <div>
                  <span className="top">Verified Sellers</span>
                  <h2>{sellerStatistics.verifiedSellers}</h2>
                </div>
                <div>
                  <span className="top">Unverified Sellers</span>
                  <h2>{sellerStatistics.unverifiedSellers}</h2>
                </div>
                <div>
                  <span className="top">Pending Sellers</span>
                  <h2>{sellerStatistics.pendingSellers}</h2>
                </div>
              </div>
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
                {loading ? (
                  <div>Loading sellers...</div>
                ) : (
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
                        <th>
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
                        </th>
                        <td></td>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length > 0 ? (
                        orders.map((order) => {
                          return (
                            <tr key={order.id}>
                              <td>
                                <input type="checkbox" />
                              </td>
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
                              <td>{order.created_at}</td>
                              <td>
                                {seller.payment_status === "failed" && (
                                  <BadgeWithIcon
                                    text={cleanAndFormat(seller.payment_status)}
                                    type="error"
                                    color="rgba(251, 55, 72, 1)"
                                    bRadius="6px"
                                    icon={
                                      <RiCheckboxCircleFill
                                        style={{ fontSize: "16px" }}
                                      />
                                    }
                                  />
                                )}
                                {seller.payment_status === "pending" && (
                                  <BadgeWithIcon
                                    text={cleanAndFormat(seller.payment_status)}
                                    type="warning"
                                    color="rgba(255, 132, 71, 1)"
                                    bRadius="6px"
                                    icon={
                                      <RiCheckboxCircleFill
                                        style={{ fontSize: "16px" }}
                                      />
                                    }
                                  />
                                )}
                                {seller.payment_status === "successful" && (
                                  <BadgeWithIcon
                                    text={cleanAndFormat(seller.payment_status)}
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
                              <td>${formatToNumber(order.total_amount)}</td>
                              <td>
                                {seller.category === "SR" && (
                                  <BulletWithBg
                                    pointColor="rgba(51, 92, 255, 1)"
                                    bgColor="rgba(235, 241, 255, 1)"
                                    text={seller.category}
                                    bRadius="6px"
                                  />
                                )}
                                {seller.category === "API" && (
                                  <BulletWithBg
                                    pointColor="rgba(125, 82, 244, 1)"
                                    bgColor="rgba(239, 235, 255, 1)"
                                    text={seller.category}
                                    bRadius="6px"
                                  />
                                )}
                              </td>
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
                              </td>
                              <td>
                                <TableOptions productId={seller.id} />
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
                )}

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
    </div>
  );
};

export default OrdersPage;
