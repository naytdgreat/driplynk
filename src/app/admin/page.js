"use client";
import Link from "next/link";
import "../../styles/admin.css";
import { PiCubeLight } from "react-icons/pi";
import { BiExpandVertical } from "react-icons/bi";
import { MdArrowForwardIos } from "react-icons/md";
import { RiLayoutGridLine } from "react-icons/ri";
import { PiUsersThree } from "react-icons/pi";
import { RiStore2Line } from "react-icons/ri";
import { CgNotes } from "react-icons/cg";
import { RiReceiptLine } from "react-icons/ri";
import { RiMegaphoneLine } from "react-icons/ri";
import { RiSettings2Line } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import Input from "../../../components/ui/forms/input";
import { TbNotification } from "react-icons/tb";
import { FaCaretDown } from "react-icons/fa";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { RiStarSmileLine } from "react-icons/ri";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { useState } from "react";
import Badge from "../../../components/ui/common/badge";
import BulletText from "../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";

const Dashboard = () => {
  const [hideNot, setHideNot] = useState(true);
  const service = {
    statusCode: 200,
    status: "true",
    message: "Queue Fetched Successfully",
    data: [
      {
        id: 1,
        schedulable_resource_id: 1,
        resource_name: "CT Room",
        patients: [
          {
            id: 1,
            hospital_number: "4673",
            first_name: "Joshua",
            last_name: "Ibrahim",
          },
          {
            id: 2,
            hospital_number: "9943",
            first_name: "Jade",
            last_name: "Hudson",
          },
        ],
      },
      {
        id: 2,
        schedulable_resource_id: 2,
        resource_name: "MRI Room",
        patients: [
          {
            id: 1,
            hospital_number: "4673",
            first_name: "Joshua",
            last_name: "Ibrahim",
          },
          {
            id: 2,
            hospital_number: "9943",
            first_name: "Jade",
            last_name: "Hudson",
          },
        ],
      },
    ],
  };

  return (
    <div className="admin">
      <aside>
        <header>
          <Link href="/admin">
            <img
              className="logo"
              src="/images/icons/driplynk-logo.svg"
              alt="driplynk logo"
            />
          </Link>

          <BiExpandVertical className="expand" />
        </header>
        <div className="links">
          <header>MAIN</header>
          <div className="grp">
            <div className="active">
              <span></span>
              <div>
                <div>
                  <RiLayoutGridLine /> <span>Dashboard</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <PiCubeLight /> <span>Inventory</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <PiUsersThree /> <span>User Management</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <RiStore2Line /> <span>Sellers List</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <CgNotes /> <span>Orders</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <RiReceiptLine /> <span>Payments</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
          </div>
        </div>
        <div className="links">
          <header>OTHERS</header>
          <div className="grp">
            <div className="active">
              <span></span>
              <div>
                <div>
                  <RiMegaphoneLine /> <span>Campaign</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <RiSettings2Line /> <span>Settings</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
            <div className="">
              <span></span>
              <div>
                <div>
                  <PiHeadphones /> <span>Support</span>
                </div>
                <MdArrowForwardIos />
              </div>
            </div>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <form>
            <Input
              inputThumbnail="/images/icons/search.svg"
              placeholder="Search..."
            />
          </form>
          <div className="nav-right">
            <div className="notifications">
              <TbNotification onClick={() => setHideNot(!hideNot)} />
              <div
                className={`notification-dropdown ${hideNot ? "hide" : ""} `}
              >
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
                            <p>
                              Your order #42 has been cancelled successfully.
                            </p>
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
                            <p>
                              Your order #41 has been cancelled successfully.
                            </p>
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
                            <p>
                              Your order #40 has been cancelled successfully.
                            </p>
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
        <div className="content">
          <div className="top-head">
            <div className="left">
              <h2>Dashboard</h2>
              <span>Welcome back to Admin</span>
            </div>
            <button>
              <HiOutlinePlusSmall /> Add Seller
            </button>
          </div>
          <div className="summaries">
            <div>
              <span className="top">Total Sales</span>
              <h2>$634,300.00</h2>
              <Badge type="success" text="+2%" />
            </div>
            <div>
              <span className="top">Total Orders</span>
              <h2>3,000</h2>
              <Badge type="danger" text="+2%" />
            </div>
            <div>
              <span className="top">Total Customers</span>
              <h2>22,000</h2>
              <Badge type="success" text="+2%" />
            </div>
            <div>
              <span className="top">Total Vendors</span>
              <h2>162</h2>
              <Badge type="success" text="+2%" />
            </div>
          </div>
          <div className="overview">
            <div className={`large`}>
              <header className={`border`}>
                <div>
                  <RiStarSmileLine />
                  <h4>Most Sold Product</h4>
                </div>
                <button>See All</button>
              </header>
              <div className="products">
                <div className="procont">
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                </div>
                <div className="divide"></div>
                <div className="procont">
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={`small`}>
              <header>
                <div>
                  <BsFileEarmarkBarGraph />
                  <h4>Sales Overview</h4>
                </div>
                <button>See All</button>
              </header>
              <div className="categories">
                <BulletText text="Clothing" pointColor="rgba(51, 92, 255, 1)" />
                <BulletText text="Shoes" pointColor="rgba(71, 194, 255, 1)" />
                <BulletText
                  text="Accessories"
                  pointColor="rgba(125, 82, 244, 1)"
                />
              </div>
              <div className="cat-details">
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowRightUpFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>CLOTHING</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowLeftDownFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>SHOES</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowLeftDownFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>ACCESSORIES</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="overview">
            <div className={`large`}>
              <header className={`border`}>
                <div>
                  <RiStarSmileLine />
                  <h4>Most Sold Product</h4>
                </div>
                <button>See All</button>
              </header>
              <div className="products">
                <div className="procont">
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                </div>
                <div className="divide"></div>
                <div className="procont">
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                  <div>
                    <div>
                      <img src="/images/illustrations/black-hoodie.png" />
                      <div>
                        <h5>Nike Tech Hoodie</h5>
                        <span>Nike</span>
                      </div>
                    </div>
                    <span>3.7K Sales</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={`small`}>
              <header>
                <div>
                  <BsFileEarmarkBarGraph />
                  <h4>Sales Overview</h4>
                </div>
                <button>See All</button>
              </header>
              <div className="categories">
                <BulletText text="Clothing" pointColor="rgba(51, 92, 255, 1)" />
                <BulletText text="Shoes" pointColor="rgba(71, 194, 255, 1)" />
                <BulletText
                  text="Accessories"
                  pointColor="rgba(125, 82, 244, 1)"
                />
              </div>
              <div className="cat-details">
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowRightUpFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>CLOTHING</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowLeftDownFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>SHOES</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ backgroundColor: "rgba(235, 241, 255, 1)" }}>
                    <RiArrowLeftDownFill
                      style={{ color: "rgba(51, 92, 255, 1)" }}
                    />
                  </span>
                  <div>
                    <h6>ACCESSORIES</h6>
                    <div>
                      <span className="amount">$96,000.00</span>{" "}
                      <Badge text="+25%" type="success" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
