"use client";
import "../../../styles/admin.css";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { useEffect, useState } from "react";
import Badge from "../../../../components/ui/common/badge";
import BulletWithBg from "../../../../components/ui/common/bulletWithBg";
import { CiCalendar } from "react-icons/ci";
import AdminNavigation from "../../../../components/admin/navigation/adminNavigation";
import Progress from "../../../../components/ui/common/progress";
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
import {
  calculateDateProgress,
  cleanAndFormat,
  formatDate,
  formatToNumber,
  sortResult,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../components/admin/pagination";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";
import { IoWarning } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../../../../components/ui/common/backdrop";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../../components/ui/loader";
import CampaignItem from "../../../../components/admin/campaignItem";

const UserManagement = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const { toasts, addToast, removeToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [campaignStatistics, setCampaignstatistics] = useState({
    totalSales: 0,
    activeCampaigns: 0,
    endedCampaigns: 0,
    allTimeCampaigns: 0,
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
        lastPage: retrievedData.pagination.last_page,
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

  const deleteCampaign = async () => {
    try {
      let selectedIDs = [];
      selectedId
        ? (selectedIDs = [selectedId])
        : (selectedIDs = campaigns
            .filter((campaign) => campaign.checked)
            .map((campaign) => campaign.id));

      console.log(selectedIDs);

      if (selectedIDs.length > 0) {
        // Delete campaigns sequentially
        for (const selectedId of selectedIDs) {
          const response = await api.patch(
            `/dashboard/update-campaign-status/${selectedId}`,
            { status: "deleted" }
          );

          if (response.data.data.statusCode !== 200) {
            throw new Error(`Failed to delete campaign ${selectedId}`);
          }
        }

        addToast(`Successfully deleted ${selectedIDs.length} campaign(s)`, {
          type: "success",
        });

        // Refresh the campaigns list
        fetchCampaigns();

        // Reset selection states
        setShowCheckboxes(false);
        setSelectedAction(null);
        setMultiSelect(false);
        setShowDeleteModal(false);
      } else {
        addToast("No campaign selected", { type: "error" });
        setShowDeleteModal(false);
      }
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      addToast("Failed to delete campaigns", {
        type: "error",
      });
    }
  };

  const handleSingleDelete = (id) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handleOpen = (id) => {
    router.push(`/admin/campaign/${id}`);
  };

  // const handleSingleDelete = async (id) => {

  //   try {
  //     const response = await api.patch(`/patch/update-campaign-status/${id}`);

  //     if (response.data.data.statusCode === 200) {
  //       addToast("Campaign deleted successfully", { type: "success" });

  //       // Remove the deleted campaign from the local state for immediate UI update
  //       setCampaigns((prevCampaigns) =>
  //         prevCampaigns.filter((campaign) => campaign.id !== id)
  //       );

  //       fetchCampaigns();
  //       return true;
  //     }
  //   } catch (error) {
  //     console.log(error.response?.data?.message || error.message);
  //     addToast(error.response?.data?.message || "Failed to delete campaign", {
  //       type: "error",
  //     });
  //     return false;
  //   }
  // };

  const [actions, setActions] = useState([
    { value: "select", label: "Select" },
    {
      value: "select-all",
      label: "Select All",
    },
  ]);

  const handleSelection = (campaignId, isChecked) => {
    setCampaigns((prevCampaigns) => {
      const updatedCampaigns = prevCampaigns.map((campaign) =>
        campaign.id === campaignId
          ? { ...campaign, checked: isChecked }
          : campaign
      );

      // Get all checked campaigns
      const checkedCampaigns = updatedCampaigns.filter(
        (campaign) => campaign.checked
      );
      setCheckedUsers(checkedCampaigns);

      return updatedCampaigns;
    });
  };

  const handleShowDeleteModal = (userId) => {
    setSelectedId(userId);
    setShowDeleteModal(true);
  };

  const handleSelectAll = () => {
    const newCheckedState = !selectAll;
    setCampaigns((prevCampaigns) =>
      prevCampaigns.map((campaign) => ({
        ...campaign,
        checked: newCheckedState,
      }))
    );
    setSelectAll(newCheckedState);
  };

  useEffect(() => {
    if (selectedAction === "select") {
      setShowCheckboxes(true);
    } else if (selectedAction === "select-all") {
      setShowCheckboxes(true);
      // Mark all campaigns as checked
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
      setSelectAll(false);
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

  const [showOptions, setShowOptions] = useState(false);
  const toggleOptions = () => {
    setShowOptions(!showOptions);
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
              <Loader />
            ) : (
              <div className="summaries">
                <div>
                  <span className="top">Total Sales</span>
                  <h2>${formatToNumber(campaignStatistics.totalSales)}</h2>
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
                    <Loader />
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
                        <CampaignItem
                          key={campaign.id}
                          campaign={campaign}
                          showCheckboxes={showCheckboxes}
                          onSelect={handleSelection} // Just pass the function reference
                          onOpen={handleOpen}
                          onDelete={handleSingleDelete}
                        />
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
