import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { GoChevronRight } from "react-icons/go";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { IoDocumentTextOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";

const InformationSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  return (
    <aside>
      <div onClick={() => router.push("/admin/settings/information/")}>
        <div>
          <IoIosInformationCircleOutline />
          <span>About DripLynk</span>
        </div>
        <GoChevronRight />
      </div>
      <div>
        <div>
          <IoDocumentTextOutline />
          <span>Help Documents</span>
        </div>
        <GoChevronRight />
      </div>
      <div>
        <div>
          <MdOutlineEmail />
          <span>Email Us</span>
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

export default InformationSidebar;
