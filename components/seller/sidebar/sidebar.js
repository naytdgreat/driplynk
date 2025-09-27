import Link from "next/link";
import { BiExpandVertical, BiFontSize } from "react-icons/bi";
import { RiLayoutGridLine } from "react-icons/ri";
import { MdArrowForwardIos } from "react-icons/md";
import { PiCubeLight } from "react-icons/pi";
import { PiUsersThree } from "react-icons/pi";
import { RiStore2Line } from "react-icons/ri";
import { CgNotes } from "react-icons/cg";
import { RiReceiptLine } from "react-icons/ri";
import { RiSettings2Line } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { containsPath } from "@/common/commonFunctions";
import { useState } from "react";

const SellerSidebar = () => {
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
            onClick={() => router.push("/seller/dashboard/")}
            className={
              containsPath(pathname, "/seller/dashboard/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiLayoutGridLine />{" "}
                <span className={collapseSidebar ? "hide" : ""}>Dashboard</span>
              </div>
              <MdArrowForwardIos className={collapseSidebar ? "hide" : ""} />
            </div>
          </div>
          <div
            onClick={() => router.push("/seller/inventory/")}
            className={
              containsPath(pathname, "/seller/inventory/") ? "active" : ""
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
            onClick={() => router.push("/seller/orders/")}
            className={
              containsPath(pathname, "/seller/orders/") ? "active" : ""
            }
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
            onClick={() => router.push("/seller/payments/")}
            className={
              containsPath(pathname, "/seller/payments/") ? "active" : ""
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
            onClick={() => router.push("/seller/settings/")}
            className={
              containsPath(pathname, "/seller/settings/") ? "active" : ""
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
            onClick={() => router.push("/seller/support/")}
            className={
              containsPath(pathname, "/seller/support/") ? "active" : ""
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

export default SellerSidebar;
