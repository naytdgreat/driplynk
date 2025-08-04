import api from "@/api/api";
import { useEffect, useState } from "react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/user/notifications?limit=5");

      if (response.data?.status) {
        setNotifications(response.data.data.notifications || []);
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

    notifications.forEach((notification) => {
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
        return "/images/icons/shopping-bag.svg";
      case "arrival":
        return "/images/icons/box.svg";
      case "discount":
        return "/images/icons/discount.svg";
      case "price_drop":
        return "/images/icons/price-tag.svg";
      default:
        return "/images/icons/bell.svg";
    }
  };

  const notificationGroups = groupNotificationsByDate();

  return (
    <div>
      <div className="notification-filters">
        <div>
          <span className="active">All</span>
          <span>Arrival</span>
          <span>Orders</span>
          <span>Discount</span>
          <span>Price Drops</span>
        </div>
      </div>

      <div style={{ padding: "15px" }}>
        {loading ? (
          <div className="loading">Loading notifications...</div>
        ) : error ? (
          <div className="error">
            {error.statusCode === 400 ? "No notifications" : ""}
          </div>
        ) : notifications.length === 0 ? (
          <div className="empty">No notifications</div>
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
                          <img src="/images/icons/user.svg" />
                          <div>
                            <div className="timing">
                              <span>
                                {notification.is_read ? "read" : "unread"}
                              </span>
                              <span>{formatTime(notification.created_at)}</span>
                            </div>
                            <div className="heading">
                              <h3>{notification.type}</h3>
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
