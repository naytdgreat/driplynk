"use client";

import Navigation from "../../../../../../components/ui/common/navigation/navigation";
import "../../../../../../src/styles/styles.css";
import { useState, useEffect, act, use } from "react";
import ProfileSidebar from "../../../../../../components/ui/profile/sidebars/profileSidebar";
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
import SettingsSidebar from "../../../../../../components/ui/profile/sidebars/settingsSidebar";
import InformationSidebar from "../../../../../../components/ui/profile/sidebars/informationSidebar";

import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import OrderInfo from "../../../../../../components/ui/profile/contents/orderInfo";
import OrderItems from "../../../../../../components/ui/profile/contents/orderItems";
import ProfileTabs from "../../../../../../components/ui/profile/profileTabs";

const EditProfile = ({ params }) => {
  const router = useRouter();
  const { id } = use(params);
  const orderId = id;
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const dispatch = useDispatch();
  const activeProfileTab = useSelector(selectActiveProfileTab);
  const activeProfileContent = useSelector(selectActiveProfileContent);
  const switchTab = (selected) => {
    dispatch(setActiveProfileTab(selected));
  };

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
      <ProfileTabs activeTab={"profile"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <ProfileSidebar />
        </div>
        <div className="content-stage">
          <OrderItems orderId={orderId} />
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
