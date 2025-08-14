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

const AdminSidebar = () => {
  const router = useRouter();
  const pathname = usePathname(); // e.g., "/products"
  //   const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  //   const currentPath = `${pathname}${
  //     searchParams.toString() ? `?${searchParams.toString()}` : ""
  //   }`;
  console.log(pathname);

  return (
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
          <div
            onClick={() => router.push("/admin/dashboard/")}
            className={
              containsPath(pathname, "/admin/dashboard/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiLayoutGridLine /> <span>Dashboard</span>
              </div>
              <MdArrowForwardIos />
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
                <PiCubeLight /> <span>Inventory</span>
              </div>
              <MdArrowForwardIos />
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
                <PiUsersThree /> <span>User Management</span>
              </div>
              <MdArrowForwardIos />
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
                <RiStore2Line /> <span>Sellers List</span>
              </div>
              <MdArrowForwardIos />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/orders/")}
            className={containsPath(pathname, "/admin/orders/") ? "active" : ""}
          >
            <span></span>
            <div>
              <div>
                <CgNotes /> <span>Orders</span>
              </div>
              <MdArrowForwardIos />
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
          <div
            onClick={() => router.push("/admin/campaign/")}
            className={
              containsPath(pathname, "/admin/campaign/") ? "active" : ""
            }
          >
            <span></span>
            <div>
              <div>
                <RiMegaphoneLine /> <span>Campaign</span>
              </div>
              <MdArrowForwardIos />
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
                <RiSettings2Line /> <span>Settings</span>
              </div>
              <MdArrowForwardIos />
            </div>
          </div>
          <div
            onClick={() => router.push("/admin/support/")}
            className={
              containsPath(pathname, "/admin/support/") ? "active" : ""
            }
          >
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
  );
};

export default AdminSidebar;
