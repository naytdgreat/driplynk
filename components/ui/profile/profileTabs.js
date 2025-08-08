import { useRouter } from "next/navigation";

const ProfileTabs = ({ activeTab }) => {
  const router = useRouter();
  return (
    <div className="profile-tabs">
      <div className="container">
        <div
          onClick={() => router.push("/profile")}
          className={activeTab === "profile" ? "active" : ""}
        >
          Profile
        </div>
        <div
          onClick={() => router.push("/settings")}
          className={activeTab === "settings" ? "active" : ""}
        >
          Settings
        </div>
        <div
          onClick={() => router.push("/information")}
          className={activeTab === "information" ? "active" : ""}
        >
          Information
        </div>
      </div>
    </div>
  );
};

export default ProfileTabs;
