import api from "@/api/api";
import { useEffect, useState } from "react";
import { BiSolidShoppingBag } from "react-icons/bi";
import { MdOutlineNewLabel } from "react-icons/md";
import { RiDeleteBin2Line, RiShoppingCart2Line } from "react-icons/ri";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [availableTypes, setAvailableTypes] = useState([]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/user/notifications?limit=5");

      if (response.data?.status) {
        const fetchedNotifications = response.data.data.notifications || [];
        setNotifications(fetchedNotifications);
        setFilteredNotifications(fetchedNotifications);

        // Extract unique types from notifications
        const types = [...new Set(fetchedNotifications.map((n) => n.type))];
        setAvailableTypes(types);
      } else {
        setError(response.data || "Failed to fetch notifications");
      }
    } catch (err) {
      console.error("Notification fetch error:", err);
      setError(err.message || "Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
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
                              <img
                                src={
                                  notification.is_read
                                    ? "/images/icons/offline.svg"
                                    : "/images/icons/online.svg"
                                }
                              />
                            </div>
                            <p>{notification.message}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Notifications;
