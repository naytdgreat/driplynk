import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useDispatch } from "react-redux";

const InformationSidebar = () => {
  const dispatch = useDispatch();
  const handleContentChange = (content) => {
    dispatch(setActiveProfileContent(content));
  };

  return (
    <aside>
      <div>
        <div>
          <img src="/images/icons/information-square.svg" />
          <span>About DripLynk</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/file.svg" />
          <span>Help Documents</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>

      <div>
        <div>
          <img src="/images/icons/mail-at-sign.svg" />
          <span>Email Us</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/logout.svg" />
          <span style={{ color: "rgba(179, 38, 30, 1)" }}>Log out</span>
        </div>
      </div>
    </aside>
  );
};

export default InformationSidebar;
