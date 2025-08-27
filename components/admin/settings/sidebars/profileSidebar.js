import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { TbUserEdit } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";

const AdminProfileSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <aside>
      <div onClick={() => router.push("/admin/settings/profile/edit-profile")}>
        <div>
          <TbUserEdit />
          <span>Edit Profile</span>
        </div>
        <GoChevronRight />
      </div>
      <div onClick={() => router.push("/admin/settings/profile/sub-admins")}>
        <div>
          <GrLocation />
          <span>Sub-Admins</span>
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

export default AdminProfileSidebar;
