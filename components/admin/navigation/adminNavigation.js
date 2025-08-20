import Input from "../../../components/ui/forms/input";
import { TbNotification } from "react-icons/tb";
import { FaCaretDown } from "react-icons/fa";
import "../../../src/styles/admin.css";
import { use, useState } from "react";

const AdminNavigation = () => {
  const [hideNot, setHideNot] = useState(true);

  return (
    <header>
      <form>
        <Input
          margin="0 0 0 0"
          inputThumbnail="/images/icons/search.svg"
          placeholder="Search..."
        />
      </form>
      <div className="nav-right">
        <div className="notifications">
          <TbNotification onClick={() => setHideNot(!hideNot)} />
          <div className={`notification-dropdown ${hideNot ? "hide" : ""} `}>
            <header>
              <h4>Notifications</h4>
              <a href="/profile/notifications/">See all</a>
            </header>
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
                <div>
                  <h4>Older</h4>
                  <div className="notifications">
                    <div>
                      <img src="/images/icons/user.svg" />
                      <div>
                        <div className="timing">
                          <span>unread</span>
                          <span>04:58 PM</span>
                        </div>
                        <div className="heading">
                          <h3>order</h3>
                          <img src="/images/icons/online.svg" />
                        </div>
                        <p>Your order #43 has been successfully paid.</p>
                      </div>
                    </div>

                    <div>
                      <img src="/images/icons/user.svg" />
                      <div>
                        <div className="timing">
                          <span>unread</span>
                          <span>04:40 PM</span>
                        </div>
                        <div className="heading">
                          <h3>order</h3>
                          <img src="/images/icons/online.svg" />
                        </div>
                        <p>Your order #42 has been cancelled successfully.</p>
                      </div>
                    </div>

                    <div>
                      <img src="/images/icons/user.svg" />
                      <div>
                        <div className="timing">
                          <span>unread</span>
                          <span>04:29 PM</span>
                        </div>
                        <div className="heading">
                          <h3>order</h3>
                          <img src="/images/icons/online.svg" />
                        </div>
                        <p>Your order #41 has been cancelled successfully.</p>
                      </div>
                    </div>

                    <div>
                      <img src="/images/icons/user.svg" />
                      <div>
                        <div className="timing">
                          <span>unread</span>
                          <span>09:13 AM</span>
                        </div>
                        <div className="heading">
                          <h3>order</h3>
                          <img src="/images/icons/online.svg" />
                        </div>
                        <p>Your order #40 has been cancelled successfully.</p>
                      </div>
                    </div>

                    <div>
                      <img src="/images/icons/user.svg" />
                      <div>
                        <div className="timing">
                          <span>unread</span>
                          <span>07:33 PM</span>
                        </div>
                        <div className="heading">
                          <h3>order</h3>
                          <img src="/images/icons/online.svg" />
                        </div>
                        <p>Your order #12 has been successfully paid.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <footer>
              <img alt="User" src="/images/illustrations/avatar.png" />
              <div>
                <strong>jude belingham</strong>
                <span>nayt.dgreat@gmail.com</span>
              </div>
            </footer>
          </div>
        </div>
        <div className="user-card">
          <div className="top">
            <img src="/images/illustrations/avatar.png" alt="user avatar" />
            <span>Juma Omondi</span>
            <FaCaretDown />
          </div>
          <div className="drpdown"></div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavigation;
