"use client";

import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";
import ProfileSidebar from "../../../../components/ui/profile/sidebars/profileSidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveProfileTab,
  setActiveProfileContent,
  setActiveNav,
} from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";
import SettingsSidebar from "../../../../components/ui/profile/sidebars/settingsSidebar";
import InformationSidebar from "../../../../components/ui/profile/sidebars/informationSidebar";
import ThreeDAvatar from "../../../../components/ui/profile/contents/threeDAvatar";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../components/ui/profile/profileTabs";
import api from "@/api/api";

const ThreeDAvatarPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated, router]);

  const dispatch = useDispatch();
  const activeProfileTab = useSelector(selectActiveProfileTab);
  const activeProfileContent = useSelector(selectActiveProfileContent);
  const switchTab = (selected) => {
    dispatch(setActiveProfileTab(selected));
  };

  const [bodyData, setBodyData] = useState(null);

  const fetchUserInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/profile");
      const retrievedInfo = response?.data?.data || [];
      setBodyData(retrievedInfo.body_data);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);
  // Rest of your code...

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <Link href={`/`}>
            <span>Shop</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          <Link href={`/profile`}>
            <span>Profile</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          <Link href={`/profile/3d-avatar`}>
            <span>3D Avatar</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"profile"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <ProfileSidebar />
        </div>
        <div className="content-stage">
          {loading ? (
            <div>Loading...</div>
          ) : (
            <ThreeDAvatar bodyData={bodyData} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreeDAvatarPage;
