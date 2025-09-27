import Link from "next/link";
import { BiExpandVertical, BiFontSize } from "react-icons/bi";
import { RiLayoutGridLine } from "react-icons/ri";
import { MdArrowForwardIos } from "react-icons/md";
import { PiCubeLight } from "react-icons/pi";
import { PiUsersThree } from "react-icons/pi";
import { RiStore2Line } from "react-icons/ri";
import { CgNotes } from "react-icons/cg";
import { RiReceiptLine } from "react-icons/ri";
import { RiMegaphoneLine } from "react-icons/ri";
import { RiSettings2Line } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { containsPath } from "@/common/commonFunctions";
import { useState } from "react";

const AdminSidebar = () => {
  const router = useRouter();
  const pathname = usePathname(); // e.g., "/products"
  const [collapseSidebar, setCollapseSidebar] = useState(false);

  return (
    <aside className={collapseSidebar ? "collapsed" : ""}>
      <header>
        <Link href="/admin">
          <img
            className="logo"
            src={
              collapseSidebar
                ? "/images/illustrations/driplynk-favicon.svg"
                : "/images/icons/driplynk-logo.svg"
            }
            alt="driplynk logo"
          />
        </Link>
        <BiExpandVertical
          onClick={() => setCollapseSidebar(!collapseSidebar)}
          className="expand"
        />
      </header>
      <div className="links">
        <header>MAIN</header>
        <div className="grp">
          <div
            onClick={() => router.push("/admin/dashboard/")}
            className={
              containsPath(pathname, "/admin/dashboard/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiLayoutGridLine />
                <span className={collapseSidebar ? "hide" : ""}>Dashboard</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/inventory/")}
            className={
              containsPath(pathname, "/admin/inventory/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <PiCubeLight />
                <span className={collapseSidebar ? "hide" : ""}>Inventory</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/user-management/")}
            className={
              containsPath(pathname, "/admin/user-management/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <PiUsersThree />
                <span className={collapseSidebar ? "hide" : ""}>
                  User Management
                </span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/sellers-list/")}
            className={
              containsPath(pathname, "/admin/sellers-list/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiStore2Line />
                <span className={collapseSidebar ? "hide" : ""}>
                  Sellers List
                </span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/orders/")}
            className={containsPath(pathname, "/admin/orders/") ? "active" : ""}
          >
            <span></span>
            <div>
              <div>
                <CgNotes />
                <span className={collapseSidebar ? "hide" : ""}>Orders</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/payments/")}
            className={
              containsPath(pathname, "/admin/payments/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiReceiptLine />
                <span className={collapseSidebar ? "hide" : ""}>Payments</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
        </div>
      </div>
      <div className="links">
        <header>OTHERS</header>
        <div className="grp">
          <div
            onClick={() => router.push("/admin/campaign/")}
            className={
              containsPath(pathname, "/admin/campaign/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiMegaphoneLine />
                <span className={collapseSidebar ? "hide" : ""}>Campaign</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/settings/")}
            className={
              containsPath(pathname, "/admin/settings/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiSettings2Line />
                <span className={collapseSidebar ? "hide" : ""}>Settings</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          {/* <div
            onClick={() => router.push("/admin/support/")}
            className={
              containsPath(pathname, "/admin/support/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <PiHeadphones />
                <span className={collapseSidebar ? "hide" : ""}>Support</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div> */}
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
