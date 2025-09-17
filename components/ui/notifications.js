import api from "@/api/api";
import { useEffect, useState } from "react";
import { BiSolidShoppingBag } from "react-icons/bi";
import { FaCircle } from "react-icons/fa6";
import { MdOutlineNewLabel } from "react-icons/md";
import { PiCubeLight } from "react-icons/pi";
import {
  RiDeleteBin2Line,
  RiMegaphoneLine,
  RiShoppingCart2Line,
} from "react-icons/ri";

const Notifications = ({ full = false }) => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [availableTypes, setAvailableTypes] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 5,
    total_pages: 1,
  });

  const fetchNotifications = async (pageNum = 1, append = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await api.get(
        `/user/notifications?page=${pageNum}&limit=5`
      );

      if (response.data?.status) {
        const fetchedNotifications = response.data.data.notifications || [];
        const paginationData = response.data.data.pagination || {
          total: 0,
          page: pageNum,
          limit: 5,
          total_pages: 1,
        };

        if (append) {
          // Append new notifications to existing ones
          setNotifications((prev) => [...prev, ...fetchedNotifications]);
        } else {
          // Replace notifications for first page or when filter changes
          setNotifications(fetchedNotifications);
        }

        setPagination(paginationData);

        // Extract unique types from all notifications
        const allNotifications = append
          ? [...notifications, ...fetchedNotifications]
          : fetchedNotifications;
        const types = [...new Set(allNotifications.map((n) => n.type))];
        setAvailableTypes(types);
      } else {
        setError(response.data || "Failed to fetch notifications");
      }
    } catch (err) {
      console.error("Notification fetch error:", err);
      setError(err.message || "Failed to fetch notifications");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchNotifications(1, false);
  }, []);

  useEffect(() => {
    if (activeFilter === "All") {
      setFilteredNotifications(notifications);
    } else {
      const filtered = notifications.filter(
        (notification) => notification.type === activeFilter
      );
      setFilteredNotifications(filtered);
    }
  }, [activeFilter, notifications]);

  const handleLoadMore = () => {
    if (pagination.page < pagination.total_pages) {
      fetchNotifications(pagination.page + 1, true);
    }
  };

  const groupNotificationsByDate = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const groups = {
      Today: [],
      Yesterday: [],
      Older: [],
    };

    filteredNotifications.forEach((notification) => {
      const notificationDate = new Date(notification.created_at);
      notificationDate.setHours(0, 0, 0, 0);

      if (notificationDate.getTime() === today.getTime()) {
        groups.Today.push(notification);
      } else if (notificationDate.getTime() === yesterday.getTime()) {
        groups.Yesterday.push(notification);
      } else {
        groups.Older.push(notification);
      }
    });

    return groups;
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "order":
        return <RiShoppingCart2Line />;
      case "arrival":
        return <MdOutlineNewLabel />;
      case "discount":
        return <MdOutlineNewLabel />;
      case "inventory":
        return <PiCubeLight />;
      case "campaigns":
        return <RiMegaphoneLine />;
      case "price_drop":
        return <MdOutlineNewLabel />;
      case "product_deletion_request":
        return <RiDeleteBin2Line />;
      default:
        return <MdOutlineNewLabel />;
    }
  };

  const formatTypeName = (type) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    // Reset to first page when filter changes
    if (filter !== activeFilter) {
      fetchNotifications(1, false);
    }
  };

  const notificationGroups = groupNotificationsByDate();

  return (
    <div>
      <div className="notification-filters">
        <div>
          <span
            className={activeFilter === "All" ? "active" : ""}
            onClick={() => handleFilterClick("All")}
          >
            All
          </span>
          {availableTypes.map((type) => (
            <span
              key={type}
              className={activeFilter === type ? "active" : ""}
              onClick={() => handleFilterClick(type)}
            >
              {formatTypeName(type)}
            </span>
          ))}
        </div>
      </div>

      <div style={{ padding: "15px" }}>
        {loading ? (
          <div className="loading">Loading notifications...</div>
        ) : error ? (
          <div className="error">
            {error.statusCode === 400 ? "No notifications" : ""}
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="empty">
            {activeFilter === "All"
              ? "No notifications"
              : `No ${formatTypeName(activeFilter)} notifications`}
          </div>
        ) : (
          <>
            {Object.entries(notificationGroups).map(
              ([groupName, groupNotifications]) =>
                groupNotifications.length > 0 && (
                  <div key={groupName}>
                    <h4>{groupName}</h4>
                    <div className="notifications">
                      {groupNotifications.map((notification) => (
                        <div key={notification.id}>
                          <span>{getNotificationIcon(notification.type)}</span>
                          <div>
                            <div className="timing">
                              <span>
                                {notification.is_read ? "read" : "unread"}
                              </span>
                              <span>{formatTime(notification.created_at)}</span>
                            </div>
                            <div className="heading">
                              <h3>{formatTypeName(notification.type)}</h3>

                              {notification.is_read ? (
                                <FaCircle className="read" />
                              ) : (
                                <FaCircle className="unread" />
                              )}
                            </div>
                            <p>{notification.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}

            {pagination.page < pagination.total_pages && full === true && (
              <div style={{ textAlign: "center", marginTop: "20px" }}>
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#f0f0f0",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: loadingMore ? "not-allowed" : "pointer",
                    opacity: loadingMore ? 0.7 : 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minWidth: "120px",
                  }}
                >
                  {loadingMore ? (
                    <>
                      <span style={{ marginRight: "8px" }}>Loading...</span>
                      <div
                        style={{
                          width: "16px",
                          height: "16px",
                          border: "2px solid #ccc",
                          borderTop: "2px solid #333",
                          borderRadius: "50%",
                          animation: "spin 1s linear infinite",
                        }}
                      ></div>
                    </>
                  ) : (
                    "Load More"
                  )}
                </button>

                {/* <div
                  style={{
                    fontSize: "12px",
                    color: "#666",
                    marginTop: "8px",
                  }}
                >
                  Showing {notifications.length} of {pagination.total}{" "}
                  notifications
                </div> */}
              </div>
            )}
          </>
        )}
      </div>

      <style jsx>{`
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Notifications;
