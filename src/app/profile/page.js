import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";

const Profile = () => {
  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span>Shop</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>Profile</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>Edit Profile</span>
          </div>
        </div>
      </div>
      <div className="profile-tabs">
        <div className="container">
          <div className="active">Profile</div>
          <div>Settings</div>
          <div>Information</div>
        </div>
      </div>
      <div className="pro-content">
        <div className="sidebar-stage">
          <aside>
            <div>
              <div>
                <img src="/images/icons/profile-edit.svg" />
                <span>Edit Profile</span>
              </div>
              <img src="/images/icons/arrow-right.svg" />
            </div>
            <div>
              <div>
                <img src="/images/icons/profile-edit.svg" />
                <span>Edit Profile</span>
              </div>
              <img src="/images/icons/arrow-right.svg" />
            </div>
          </aside>
        </div>
        <div className="content-stage"></div>
      </div>
    </div>
  );
};

export default Profile;
