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
import { TbPointFilled, TbTrash } from "react-icons/tb";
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
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../../../../components/ui/common/backdrop";
import TableOptionsUsers from "../../../../components/admin/tableOptionsUsers";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../../components/ui/loader";

const UserManagement = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);
  const { toasts, addToast, removeToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [userStatistics, setUserStatistics] = useState({
    totalUsers: 0,
    activeUsers: 0,
    suspendedUsers: 0,
    pendingUsers: 0,
  });

  const fetchUserStatistics = async () => {
    try {
      setStatsLoading(true);
      const response = await api.get("/dashboard/users-stats", {});
      const retrievedData = response?.data?.data || {};
      setUserStatistics({
        totalUsers: retrievedData.total_users,
        activeUsers: retrievedData.active_users,
        suspendedUsers: retrievedData.suspended_users,
        pendingUsers: retrievedData.pending_users,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserStatistics();
  }, []);
  console.log(userStatistics);

  const [queryParams, setQueryParams] = useState({
    page: 1,
  });

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/users", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      // Add checked property directly to each users
      const usersWithSelection = retrievedData.users.map((user) => ({
        ...user,
        checked: false,
      }));

      setUsers(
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
        setUsers([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    console.log(sortBy, selSortBy);
    if (sortBy === selSortBy) {
      setUsers(sortResult(users, selSortBy, order));
      setSortBy(selSortBy);
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setUsers(sortResult(users, selSortBy, "asc"));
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
      page: 1,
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
          return users.filter((user) => user.checked).map((user) => user.id);
        };
        const data = { user_ids: selectedIDs(), status: "suspended" };
        const response = await api.patch(`/dashboard/users-status`, {
          data,
        });
      } else {
        const data = { user_ids: [selectedId], status: "suspended" };
        const response = await api.patch(`/dashboard/users-status`, {
          data,
        });
      }
      if (response.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowUserSuspend(false);
          fetchUsers();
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

  const deleteUser = async () => {
    try {
      if (multiSelect) {
        const selectedIDs = () => {
          return users.filter((user) => user.checked).map((user) => user.id);
        };
        const data = { user_ids: selectedIDs(), status: "deleted" };
        const response = await api.patch(`/dashboard/users-status`, {
          data,
        });
      } else {
        const data = { user_ids: [selectedId], status: "deleted" };
        const response = await api.patch(`/dashboard/users-status`, {
          data,
        });
      }

      if (response.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowDeleteModal(false);
          fetchUsers();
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

  const [actions, setActions] = useState([
    { value: "select", label: "Select" },
    {
      value: "select-all",
      label: "Select All",
    },
  ]);

  const handleSelection = (productId) => {
    console.log(productId);

    setUsers((prevUsers) => {
      const updatedUsers = prevUsers.map((user) =>
        user.id === productId ? { ...user, checked: !user.checked } : user
      );
      // Get all checked users
      const checked = updatedUsers.filter((user) => user.checked);
      if (checked.length > 0) {
      }
      setCheckedUsers(checked);
      //

      return updatedUsers;
    });
  };

  const handleOpen = (userId) => {
    router.push(`/admin/user-management/${userId}`);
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
      setUsers((prevUsers) =>
        prevUsers.map((users) => ({
          ...users,
          checked: false,
        }))
      );
      setSelectAll(false);
    } else {
      setUsers((prevUsers) =>
        prevUsers.map((users) => ({
          ...users,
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
      setUsers((prevUsers) =>
        prevUsers.map((user) => ({
          ...user,
          checked: true,
        }))
      );
      setSelectAll(true);
    } else if (selectedAction === "delete-selected") {
      setMultiSelect(true);
      setShowDeleteModal(true);
    } else if (selectedAction === "suspend-selected") {
      setMultiSelect(true);
      setShowUserSuspend(true);
    } else {
      setShowCheckboxes(false);
      setUsers((prevUsers) =>
        prevUsers.map((user) => ({
          ...user,
          checked: false,
        }))
      );
    }
  }, [selectedAction]);

  useEffect(() => {
    if (users.some((user) => user.checked === true)) {
      setActions([
        { value: "select", label: "Select" },
        {
          value: "select-all",
          label: "Select All",
        },
        {
          value: "suspend-selected",
          label: "Suspend Selected",
          color: "red",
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
  }, [users]);

  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      role: selectedRole,
      status: selectedStatus,
      date_from: range[0]?.startDate
        ? format(range[0].startDate, "yyyy-MM-dd")
        : null,
      date_to: range[0]?.endDate
        ? format(range[0].endDate, "yyyy-MM-dd")
        : null,
    }));
  }, [selectedRole, selectedStatus, range]);

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>User Management</h2>
                <span>Manage and keep track of your Users</span>
              </div>
              {/* <button>
                  <HiOutlinePlusSmall /> Stock Settings
                </button> */}
            </div>

            <div className="summaries">
              <div>
                <span className="top">Total Users</span>
                <h2>{userStatistics.totalUsers}</h2>
              </div>
              <div>
                <span className="top">Active Users</span>
                <h2>{userStatistics.activeUsers}</h2>
              </div>
              <div>
                <span className="top">Pending Users</span>
                <h2>{userStatistics.pendingUsers}</h2>
              </div>
              <div>
                <span className="top">Suspended Users</span>
                <h2>{userStatistics.suspendedUsers}</h2>
              </div>
            </div>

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
                        { value: "user", label: "User" },
                        { value: "retailer", label: "Retailer" },
                        { value: "sub_admin", label: "Sub Admin" },
                        { value: "admin", label: "Admin" },
                      ]}
                      value={selectedRole}
                      onChange={setSelectedRole}
                      placeholder="Role"
                      searchable={false}
                    />

                    <CustomSelect
                      options={[
                        { value: "active", label: "Active" },
                        { value: "suspended", label: "Suspended" },
                        { value: "pending", label: "Pending" },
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

                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <input
                            onChange={() => handleSelectAll()}
                            checked={selectAll}
                            style={{
                              display: `${!showCheckboxes ? "none" : ""}`,
                            }}
                            type="checkbox"
                          />
                          <span>User ID</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("id")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Name</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("name")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Location</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("timezone")}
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
                          <span>Wishlist</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("wishlist_count")}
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
                          <span>Orders</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("order_count")}
                          />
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
                    ) : users.length > 0 ? (
                      users.map((user) => {
                        const dateTime = user.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={user.id}>
                            <td>
                              <div className="t-checkbox">
                                <input
                                  onChange={() => handleSelection(user.id)}
                                  checked={user.checked}
                                  style={{
                                    display: `${!showCheckboxes ? "none" : ""}`,
                                  }}
                                  type="checkbox"
                                />
                                <span>{user.id}</span>
                              </div>
                            </td>
                            <td width={"300px"}>
                              <div className="card-one">
                                <img
                                  src={
                                    user.avatar
                                      ? user.avatar
                                      : "/images/illustrations/avatar.png"
                                  }
                                />
                                <div>
                                  <h4
                                    style={{ cursor: "pointer" }}
                                    onClick={() =>
                                      router.push(
                                        `/admin/user-management/${user.id}`
                                      )
                                    }
                                  >
                                    {user.name}
                                  </h4>
                                  <span>{user.email}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span>{user.timezone}</span>
                            </td>
                            <td>{formatDate(date)}</td>
                            <td>{user.wishlist_count}</td>
                            <td>
                              {user.status === "active" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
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
                              {user.status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {user.status === "suspended" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {user.status === "deleted" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <TbTrash style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                            </td>
                            <td>
                              <span>${user.order_count}</span>
                            </td>

                            <td>
                              <TableOptionsUsers
                                userId={user.id}
                                checked={user.checked}
                                onOpen={() => handleOpen(user.id)}
                                onSelect={() => handleSelectUser(user.id)}
                                onSuspend={() => handleShowSuspend(user.id)}
                                onDelete={() => handleShowDeleteModal(user.id)}
                              />
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8">No users found</td>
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
                <h4>Delete User</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete selected users?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={deleteUser}>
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
