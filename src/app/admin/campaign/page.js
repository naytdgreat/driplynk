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
import { RxCross2 } from "react-icons/rx";
import { FaToggleOn } from "react-icons/fa6";
import { RiToggleLine } from "react-icons/ri";
import { SlOptions } from "react-icons/sl";
import { AiOutlineLink } from "react-icons/ai";

import api from "@/api/api";
import { current } from "@reduxjs/toolkit";
import { ca } from "date-fns/locale";
import {
  calculateDateProgress,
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
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../../../../components/ui/common/backdrop";
import TableOptionsUsers from "../../../../components/admin/tableOptionsUsers";

const UserManagement = () => {
  const router = useRouter();
  const { toasts, addToast, removeToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [campaignStatistics, setCampaignstatistics] = useState({
    totalUsers: 0,
    activeUsers: 0,
    suspendedUsers: 0,
    pendingUsers: 0,
  });

  const fetchCampaignStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/dashboard/campaign-statistics", {});
      const retrievedData = response?.data?.data || {};
      setCampaignstatistics({
        totalSales: retrievedData.total_sales,
        activeCampaigns: retrievedData.active_campaigns,
        endedCampaigns: retrievedData.ended_campaigns,
        allTimeCampaigns: retrievedData.total_campaigns_all_time,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaignStatistics();
  }, []);

  const [queryParams, setQueryParams] = useState({
    page: 1,
  });

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/campaigns", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      // Add checked property directly to each campaigns
      const usersWithSelection = retrievedData.campaigns.map((campaign) => ({
        ...campaign,
        checked: false,
      }));

      setCampaigns(
        order
          ? sortResult(usersWithSelection, sortBy, order)
          : usersWithSelection
      );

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
      if (error.response.data.statusCode === 404) {
        setCampaigns([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    console.log(sortBy, selSortBy);
    if (sortBy === selSortBy) {
      setCampaigns(sortResult(campaigns, selSortBy, order));
      setSortBy(selSortBy);
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setCampaigns(sortResult(campaigns, selSortBy, "asc"));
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

  const [selectedId, setSelectedId] = useState(null);
  const [showUserSuspend, setShowUserSuspend] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [checkedUsers, setCheckedUsers] = useState();
  const [selectAll, setSelectAll] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);
  const [multiSelect, setMultiSelect] = useState(false);

  const suspendUser = async () => {
    try {
      if (multiSelect) {
        const selectedIDs = () => {
          return campaigns
            .filter((campaign) => campaign.checked)
            .map((campaign) => campaign.id);
        };
        const data = { user_ids: selectedIDs };
        const response = await api.delete(`/dashboard/batch-campaigns`, {
          data: data,
        });
      } else {
        const response = await api.delete(`/dashboard/userss/${selectedId}`);
      }
      const retrievedCarts = response?.data?.data?.carts || [];
      if (response.data.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        return true;
      }
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  const deleteCampaign = async () => {
    try {
      if (multiSelect) {
        const selectedIDs = () => {
          return campaigns
            .filter((campaign) => campaign.checked)
            .map((campaign) => campaign.id);
        };
        const data = { user_ids: selectedIDs() };
        const response = await api.patch(`/patch/update-campaign-status`, {
          data: data,
        });
      } else {
        const response = await api.patch(
          `/patch/update-campaign-status/${selectedId}`
        );
      }
      const retrievedCarts = response?.data?.data?.carts || [];
      if (response.data.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        return true;
      }
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  const [actions, setActions] = useState([
    { value: "select", label: "Select" },
    {
      value: "select-all",
      label: "Select All",
    },
  ]);

  const handleSelection = (productId) => {
    console.log(productId);

    setCampaigns((prevCampaigns) => {
      const updatedUsers = prevCampaigns.map((campaign) =>
        campaign.id === productId
          ? { ...campaign, checked: !campaign.checked }
          : campaign
      );
      // Get all checked campaigns
      const checked = updatedUsers.filter((campaign) => campaign.checked);
      if (checked.length > 0) {
      }
      setCheckedUsers(checked);
      //

      return updatedUsers;
    });
  };

  const handleOpen = (userId) => {
    router.push(`/admin/campaign-management/${userId}`);
  };

  const handleSelectUser = (userId) => {
    setShowCheckboxes(true);
    handleSelection(userId);
  };

  const handleShowSuspend = (userId) => {
    setSelectedId(userId);
    setShowUserSuspend(true);
  };

  const handleShowDeleteModal = (userId) => {
    setSelectedId(userId);
    setShowDeleteModal(true);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setCampaigns((prevCampaigns) =>
        prevCampaigns.map((campaigns) => ({
          ...campaigns,
          checked: false,
        }))
      );
      setSelectAll(false);
    } else {
      setCampaigns((prevCampaigns) =>
        prevCampaigns.map((campaigns) => ({
          ...campaigns,
          checked: true,
        }))
      );
      setSelectAll(true);
    }
  };

  useEffect(() => {
    if (selectedAction === "select") {
      setShowCheckboxes(true);
    } else if (selectedAction === "select-all") {
      setShowCheckboxes(true);
      //mark all
      setCampaigns((prevCampaigns) =>
        prevCampaigns.map((campaign) => ({
          ...campaign,
          checked: true,
        }))
      );
      setSelectAll(true);
    } else if (selectedAction === "delete-selected") {
      setMultiSelect(true);
      setShowDeleteModal(true);
    } else {
      setShowCheckboxes(false);
      setCampaigns((prevCampaigns) =>
        prevCampaigns.map((campaign) => ({
          ...campaign,
          checked: false,
        }))
      );
    }
  }, [selectedAction]);

  useEffect(() => {
    if (campaigns.some((campaign) => campaign.checked === true)) {
      setActions([
        { value: "select", label: "Select" },
        {
          value: "select-all",
          label: "Select All",
        },
        {
          value: "delete-selected",
          label: "Delete Selected",
          color: "red",
        },
      ]);
    } else {
      setActions([
        { value: "select", label: "Select" },
        {
          value: "select-all",
          label: "Select All",
        },
      ]);
    }
  }, [campaigns]);

  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      role: selectedRole,
      status: selectedStatus,
      start_date: range[0]?.startDate
        ? format(range[0].startDate, "yyyy-MM-dd")
        : null,
      end_date: range[0]?.endDate
        ? format(range[0].endDate, "yyyy-MM-dd")
        : null,
    }));
  }, [selectedRole, selectedStatus, range]);

  console.log(campaigns);

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>Campaign </h2>
                <span>Create and manage campaigns</span>
              </div>
              <button
                onClick={() => router.push("/admin/campaign/create-campaign")}
              >
                <HiOutlinePlusSmall /> Create Campaign
              </button>
            </div>

            {statsLoading ? (
              <div>Loading stats...</div>
            ) : (
              <div className="summaries">
                <div>
                  <span className="top">Total Sales</span>
                  <h2>${campaignStatistics.totalSales}</h2>
                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Active Campaigns</span>
                  <h2>{campaignStatistics.activeCampaigns}</h2>

                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Ended Campaigns</span>
                  <h2>{campaignStatistics.endedCampaigns}</h2>

                  <span className="stats-period">This month</span>
                </div>
                <div>
                  <span className="top">Total Campaigns</span>
                  <h2>{campaignStatistics.allTimeCampaigns}</h2>

                  <span className="stats-period">All time</span>
                </div>
              </div>
            )}

            <div className="overview">
              <div style={{ border: "none", padding: "0" }} className={`full`}>
                <div
                  style={{ marginBottom: "20px" }}
                  className="invent-filters"
                >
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

                    <CustomSelect
                      options={[
                        { value: "active", label: "Active" },
                        { value: "draft", label: "Draft" },
                        { value: "ended", label: "Ended" },
                        { value: "deleted", label: "Deleted" },
                      ]}
                      value={selectedStatus}
                      onChange={setSelectedStatus}
                      placeholder="Status"
                      searchable={false}
                    />
                  </div>
                  <div>
                    <CustomSelect
                      options={actions}
                      value={selectedAction}
                      onChange={setSelectedAction}
                      placeholder="Actions"
                      searchable={false}
                    />
                  </div>
                </div>

                <div className="campaign-list">
                  {loading ? (
                    <div>Loading...</div>
                  ) : campaigns.length > 0 ? (
                    campaigns.map((campaign) => {
                      let pgColor = null;
                      if (campaign.status === "active") {
                        pgColor = "rgba(31, 193, 107, 1)";
                      } else if (campaign.status == "ended") {
                        pgColor = "rgba(251, 55, 72, 1)";
                      } else {
                        pgColor = "rgba(225, 228, 234, 1)";
                      }

                      return (
                        <div className="campaign" key={campaign.id}>
                          <div className="illustration">
                            <img
                              src={campaign.media[0]}
                              alt="Campaign illustration"
                            />
                          </div>
                          <div className="body">
                            <div className="toggle">
                              {showCheckboxes && (
                                <input
                                  type="checkbox"
                                  checked={campaign.checked}
                                  onChange={() => handleSelection(campaign.id)}
                                />
                              )}

                              {campaign.status === "active" &&
                                !showCheckboxes && (
                                  <FaToggleOn className="on" />
                                )}
                              {campaign.status !== "active" &&
                                !showCheckboxes && (
                                  <RiToggleLine className="on" />
                                )}

                              <div className="options">
                                <SlOptions />
                                <div></div>
                              </div>
                            </div>
                            <div className="title">
                              <h4>{trimString(campaign.title, 60)}</h4>
                              <Badge text={campaign.code} type="sky" />
                              {campaign.external_link && (
                                <span className="link">
                                  <AiOutlineLink /> Linked
                                </span>
                              )}
                            </div>
                            <p>{campaign.description}</p>
                            <div className="date">
                              <div className="stock-level">
                                <span>
                                  Start Date: {formatDate(campaign.start_date)}
                                </span>
                                <span>
                                  End Date: {formatDate(campaign.end_date)}
                                </span>
                              </div>
                              <Progress
                                progressBg="rgba(225, 228, 234, 1)"
                                progressColor={pgColor}
                                width={calculateDateProgress(
                                  campaign.start_date,
                                  campaign.end_date
                                )}
                              />
                            </div>
                            <div className="keynotes">
                              <BulletWithBg
                                pointColor="rgba(82, 88, 102, 1)"
                                bgColor="transparent"
                                text={cleanAndFormat(campaign.gender)}
                                bRadius="6px"
                                border="1px solid rgba(225, 228, 234, 1)"
                              />
                              <BulletWithBg
                                pointColor="rgba(14, 18, 27, 1)"
                                bgColor="rgba(242, 245, 248, 1)"
                                text="Custom"
                                bRadius="6px"
                              />
                              <BulletWithBg
                                pointColor="rgba(0, 123, 255, 1)"
                                bgColor="rgba(242, 245, 248, 1)"
                                text="App & Email"
                                bRadius="6px"
                              />
                            </div>
                            <div className="use-count">
                              <span>USED:</span>
                              <span>{campaign.total_uses}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div>No campaign found</div>
                  )}
                </div>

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
                <h4>Delete Campaign(s)</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete selected campaigns?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={deleteCampaign}>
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

export default UserManagement;
