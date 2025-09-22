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
import { Toast, useToast } from "@/hooks/toast";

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
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { useRouter } from "next/navigation";
import AddSeller from "../../../../components/admin/addSeller";
import TableOptionsSellers from "../../../../components/admin/tableOptionsSellers";
import Backdrop from "../../../../components/ui/common/backdrop";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import Loader from "../../../../components/ui/loader";

const SellersListPage = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const { toasts, addToast, removeToast } = useToast();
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

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const [queryParams, setQueryParams] = useState({
    page: 1,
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

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/sellers", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      setSellers(
        order
          ? sortResult(retrievedData.sellers, sortBy, order)
          : retrievedData.sellers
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
      console.error("Failed to fetch protected data:", error);
      if (error.response.data.statusCode === 404) {
        setSellers([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    console.log(sortBy, selSortBy);
    if (sortBy === selSortBy) {
      setSellers(sortResult(sellers, selSortBy, order));
      setSortBy(selSortBy);
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSellers(sortResult(sellers, selSortBy, "asc"));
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

  const [addSellerDisplay, setAddSellerDisplay] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showSellerSuspend, setShowSellerSuspend] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [checkedUsers, setCheckedUsers] = useState();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);
  const [multiSelect, setMultiSelect] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedSortBy, setSelectedSortBy] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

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
      page: 1,
    }));
  };

  const suspendSeller = async () => {
    try {
      let data = null;
      if (multiSelect) {
        const selectedIDs = () => {
          return sellers
            .filter((seller) => seller.checked)
            .map((seller) => seller.id);
        };
        data = { user_ids: selectedIDs(), status: "suspended" };
      } else {
        data = { user_ids: [selectedId], status: "suspended" };
      }

      const response = await api.patch(`/dashboard/users-status`, data);

      if (response.data.statusCode === 200) {
        addToast("Seller(s) suspended", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowSuspendModal(false);
          fetchSellers();
        }, 1000);
        return true;
      }
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  const deleteSeller = async () => {
    try {
      let data = null;
      if (multiSelect) {
        const selectedIDs = () => {
          return sellers
            .filter((seller) => seller.checked)
            .map((seller) => seller.id);
        };
        data = { user_ids: selectedIDs(), status: "deleted" };
      } else {
        data = { user_ids: [selectedId], status: "deleted" };
      }
      const response = await api.patch(`/dashboard/users-status`, data);
      if (response.data.statusCode === 200) {
        addToast("Seller(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowDeleteModal(false);
          fetchSellers();
        }, 1000);
        return true;
      }
    } catch (error) {
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  const handleOpen = (sellerId) => {
    router.push(`/admin/sellers-list/${sellerId}`);
  };

  const handleSelectUser = (sellerId) => {
    setShowCheckboxes(true);
    handleSelection(sellerId);
  };

  const handleShowSuspend = (sellerId) => {
    setSelectedId(sellerId);
    setShowSellerSuspend(true);
  };

  const handleShowDeleteModal = (sellerId) => {
    setSelectedId(sellerId);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      status: selectedStatus,
      sort_by: selectedSortBy,
      sort_order: selectedOrder,
    }));
  }, [selectedStatus, selectedSortBy, selectedOrder]);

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
              <Loader />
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
                        { value: "verified", label: "Verified" },
                        { value: "approved", label: "Approved" },
                        { value: "pending", label: "Pending" },
                        { value: "rejected", label: "Rejected" },
                      ]}
                      value={selectedStatus}
                      onChange={setSelectedStatus}
                      placeholder="Status"
                      searchable={false}
                    />
                    <CustomSelect
                      options={[
                        { value: "created_at", label: "Date Created" },
                        { value: "status", label: "Status" },
                        { value: "category", label: "Category" },
                        { value: "name", label: "Name" },
                      ]}
                      value={selectedSortBy}
                      onChange={setSelectedSortBy}
                      placeholder="Sort By"
                      searchable={false}
                    />
                    <CustomSelect
                      options={[
                        { value: "asc", label: "Ascending" },
                        { value: "desc", label: "Descending" },
                      ]}
                      value={selectedOrder}
                      onChange={setSelectedOrder}
                      placeholder="Order By"
                      searchable={false}
                    />
                  </div>
                  {/* <div>
                    <CustomSelect
                      options={actions}
                      value={selectedAction}
                      onChange={setSelectedAction}
                      placeholder="Actions"
                      searchable={false}
                    />
                  </div> */}
                </div>
                <table className="admintable">
                  <thead>
                    <tr>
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
                            onClick={() => handleSort("kvk_number")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Date</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("created_at")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Verification Status</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("status")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Sales & Products</span>
                          {/* <RiExpandUpDownLine
                            onClick={() => handleSort("price")}
                          /> */}
                        </div>
                      </th>
                      <td></td>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8">
                          <Loader />
                        </td>
                      </tr>
                    ) : sellers.length > 0 ? (
                      sellers.map((seller) => {
                        const dateTime = seller.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={seller.id}>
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
                                    {seller.name
                                      ? trimString(seller.name, 60)
                                      : `Seller ${seller.id}`}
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
                              {seller.verification_status === "unverified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.verification_status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.verification_status === "verified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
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
                              <TableOptionsSellers
                                sellerId={seller.id}
                                onOpen={() => handleOpen(seller.id)}
                                onSelect={() => handleSelectSeller(seller.id)}
                                onSuspend={() => handleShowSuspend(seller.id)}
                                onDelete={() =>
                                  handleShowDeleteModal(seller.id)
                                }
                              />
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
      {addSellerDisplay && (
        <AddSeller onClose={() => setAddSellerDisplay(false)} />
      )}
      {showSellerSuspend && (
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
                <h4>Suspend Seller</h4>
                <span>Are you sure you want to suspend seller?</span>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowSellerSuspend(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={suspendSeller}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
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
                <h4>Delete Seller</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete selected sellers?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={deleteSeller}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SellersListPage;
