"use client";

import Navigation from "../../../components/ui/common/navigation/navigation";
import Input from "../../../components/ui/forms/input";
import "../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";
import Backdrop from "../../../components/ui/common/backdrop";
import ProfileSidebar from "../../../components/ui/profile/sidebars/profileSidebar";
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
import SettingsSidebar from "../../../components/ui/profile/sidebars/settingsSidebar";
import InformationSidebar from "../../../components/ui/profile/sidebars/informationSidebar";
import ProfileEdit from "../../../components/ui/profile/contents/profileEdit";
import SavedAddresses from "../../../components/ui/profile/contents/savedAddresses";
import ThreeDAvatar from "../../../components/ui/profile/contents/threeDAvatar";
import FavBrands from "../../../components/ui/profile/contents/favBrands";
import OrderHistorySection from "../../../components/ui/profile/contents/orderHistorySection";
import ReviewSection from "../../../components/ui/profile/contents/reviewSection";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

const Profile = () => {
  const router = useRouter();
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

  // Rest of your code...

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
          <div
            onClick={() => switchTab("profile")}
            className={activeProfileTab === "profile" ? "active" : ""}
          >
            Profile
          </div>
          <div
            onClick={() => switchTab("settings")}
            className={activeProfileTab === "settings" ? "active" : ""}
          >
            Settings
          </div>
          <div
            onClick={() => switchTab("information")}
            className={activeProfileTab === "information" ? "active" : ""}
          >
            Information
          </div>
        </div>
      </div>
      <div className="pro-content">
        <div className="sidebar-stage">
          {activeProfileTab === "profile" && <ProfileSidebar />}
          {activeProfileTab === "settings" && <SettingsSidebar />}
          {activeProfileTab === "information" && <InformationSidebar />}
        </div>
        <div className="content-stage">
          {activeProfileTab === "profile" &&
            activeProfileContent === "profile-edit" && <ProfileEdit />}
          {activeProfileTab === "profile" &&
            activeProfileContent === "addresses" && <SavedAddresses />}
          {activeProfileTab === "profile" &&
            activeProfileContent === "3d-avatar" && <ThreeDAvatar />}
          {activeProfileTab === "profile" &&
            activeProfileContent === "favourite-brands" && <FavBrands />}
          {activeProfileTab === "profile" &&
            activeProfileContent === "order-history" && <OrderHistorySection />}
          {activeProfileTab === "profile" &&
            activeProfileContent === "ratings-and-reviews" && <ReviewSection />}
        </div>
      </div>
    </div>
  );
};

export default Profile;
