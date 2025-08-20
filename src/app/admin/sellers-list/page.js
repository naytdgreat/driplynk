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
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../components/admin/pagination";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { useRouter } from "next/navigation";
import AddSeller from "../../../../components/admin/addSeller";

const SellersListPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [sellers, setSellers] = useState([]);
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

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/sellers", {
        params: {
          page: currentPage,
        },
      });
      const retrievedData = response?.data?.data || [];
      setSellers(retrievedData.sellers);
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
    fetchSellers();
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

  const [addSellerDisplay, setAddSellerDisplay] = useState(false);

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
              <button onClick={() => setAddSellerDisplay(true)}>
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
                <table className="admintable">
                  <thead>
                    <tr>
                      <td></td>
                      <th>
                        <div className="theader">
                          <span>Seller Name</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("name")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Category</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("category")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>KVK</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("kvk")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Date</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("date")}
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
                          <span>Sales & Products</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("price")}
                          />
                        </div>
                      </th>
                      <td></td>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8">Loading sellers...</td>
                      </tr>
                    ) : sellers.length > 0 ? (
                      sellers.map((seller) => {
                        const dateTime = seller.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={seller.id}>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td width={"300px"}>
                              <div className="card-one">
                                <img
                                  src={
                                    seller.avatar
                                      ? seller.avatar
                                      : "/images/illustrations/avatar.png"
                                  }
                                />
                                <div>
                                  <h4
                                    style={{ cursor: "pointer" }}
                                    onClick={() =>
                                      router.push(
                                        `/admin/sellers-list/${seller.id}`
                                      )
                                    }
                                  >
                                    {trimString(seller.name, 60)}
                                  </h4>
                                  <span>{seller.email}</span>
                                </div>
                              </div>
                            </td>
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
                            <td>{formatDate(date)}</td>
                            <td>
                              {seller.status === "unverified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(seller.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(seller.status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.status === "verified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(seller.status)}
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
                        <td colSpan="8">No sellers found</td>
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
      {addSellerDisplay && (
        <AddSeller onClose={() => setAddSellerDisplay(false)} />
      )}
    </div>
  );
};

export default SellersListPage;
