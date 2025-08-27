import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { TbUserEdit } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";
import { IoNotificationsOutline } from "react-icons/io5";
import { GrShieldSecurity } from "react-icons/gr";
import { IoLanguage } from "react-icons/io5";
import { CgDarkMode } from "react-icons/cg";

const AdminAccountSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <aside>
      <div onClick={() => router.push("/admin/settings/account/notifications")}>
        <div>
          <IoNotificationsOutline />
          <span>Notifications</span>
        </div>
        <GoChevronRight />
      </div>
      <div onClick={() => router.push("/admin/settings/account/security")}>
        <div>
          <GrShieldSecurity />
          <span>Security</span>
        </div>
        <GoChevronRight />
      </div>
      <div onClick={() => router.push("/admin/settings/account/language")}>
        <div>
          <IoLanguage />
          <span>Language</span>
        </div>
        <GoChevronRight />
      </div>
      <div>
        <div>
          <CgDarkMode />
          <span>Dark Mode</span>
        </div>
        <GoChevronRight />
      </div>
      <div>
        <div>
          <RiLogoutCircleRLine className="red" />
          <span style={{ color: "rgba(179, 38, 30, 1)" }}>Log out</span>
        </div>
      </div>
    </aside>
  );
};

export default AdminAccountSidebar;
