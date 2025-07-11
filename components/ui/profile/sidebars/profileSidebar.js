import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { useDispatch } from "react-redux";

const ProfileSidebar = () => {
  const dispatch = useDispatch();
  const handleContentChange = (content) => {
    dispatch(setActiveProfileContent(content));
  };
  return (
    <aside>
      <div onClick={() => handleContentChange("profile-edit")}>
        <div>
          <img src="/images/icons/profile-edit.svg" />
          <span>Edit Profile</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div onClick={() => handleContentChange("addresses")}>
        <div>
          <img src="/images/icons/location.svg" />
          <span>Saved Address</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>

      <div onClick={() => handleContentChange("3d-avatar")}>
        <div>
          <img src="/images/icons/3d-avatar.svg" />
          <span>3D-Avatar</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div onClick={() => handleContentChange("favourite-brands")}>
        <div>
          <img src="/images/icons/shopping-bag-favorite.svg" />
          <span>Favourite Brands</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div onClick={() => handleContentChange("order-history")}>
        <div>
          <img src="/images/icons/location.svg" />
          <span>Order History</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div onClick={() => handleContentChange("ratings-and-reviews")}>
        <div>
          <img src="/images/icons/star-line.svg" />
          <span>Ratings and Reviews</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/user-switch.svg" />
          <span>Switch to Seller Profile</span>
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

export default ProfileSidebar;
