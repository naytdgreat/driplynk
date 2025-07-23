"use client";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import api from "@/api/api";

const NavNotifications = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const [display, setDisplay] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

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
    if (display && isAuthenticated) {
      fetchNotifications();
    }
  }, [display, isAuthenticated]);

  const toggleDisplay = (e) => {
    e.stopPropagation();
    setDisplay(!display);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setDisplay(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
    <>
      <div className="nav-notifications">
        <img
          ref={buttonRef}
          onClick={
            isAuthenticated ? toggleDisplay : () => setShowLoginModal(true)
          }
          src="/images/icons/notification-square.svg"
          alt="Notifications"
        />
        {isAuthenticated && display && (
          <div
            ref={dropdownRef}
            className={`notification-dropdown ${display ? "show" : ""}`}
          >
            <header>
              <h4>Notifications</h4>
              <Link href="/notifications">See all</Link>
            </header>

            {/* <div className="filters">
              <div>
                <span className="active">All</span>
                <span>Arrival</span>
                <span>Orders</span>
                <span>Discount</span>
                <span>Price Drops</span>
              </div>
            </div> */}

            <div className="body">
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
                              <div
                                key={notification.id}
                                className={notification.is_read ? "" : "unread"}
                              >
                                <img
                                  src={getNotificationIcon(notification.type)}
                                  alt={notification.type}
                                />
                                <div>
                                  <div className="timing">
                                    <span>
                                      {notification.type.replace("_", " ")}
                                    </span>
                                    <span>
                                      {formatTime(notification.created_at)}
                                    </span>
                                  </div>
                                  <div className="heading">
                                    <h3>
                                      {notification.message.split(":")[0]}
                                    </h3>
                                    {!notification.is_read && (
                                      <span className="unread-dot"></span>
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
                </>
              )}
            </div>

            <footer>
              <img
                src={user?.avatar || "/images/illustrations/avatar.png"}
                alt="User"
              />
              <div>
                <strong>{user?.name || "User"}</strong>
                <span>{user?.email || ""}</span>
              </div>
            </footer>
          </div>
        )}
      </div>

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          redirectPath={currentPath}
        />
      )}
    </>
  );
};

export default NavNotifications;
