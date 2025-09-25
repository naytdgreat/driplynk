"use client";

import Navigation from "../../../../../components/ui/common/navigation/navigation";
import "../../../../../src/styles/styles.css";
import { useState, useEffect, act, use } from "react";
import ProfileSidebar from "../../../../../components/ui/profile/sidebars/profileSidebar";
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
import SettingsSidebar from "../../../../../components/ui/profile/sidebars/settingsSidebar";
import InformationSidebar from "../../../../../components/ui/profile/sidebars/informationSidebar";
import OrderHistorySection from "../../../../../components/ui/profile/contents/orderHistorySection";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import OrderInfo from "../../../../../components/ui/profile/contents/orderInfo";
import Link from "next/link";
import ProfileTabs from "../../../../../components/ui/profile/profileTabs";

const OrderInfoSection = ({ params }) => {
  const { id } = use(params);
  const orderId = id;
  const router = useRouter();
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
          <Link href={`/profile/order-history`}>
            <span>Order History</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          <Link href={`/profile/order-history/${orderId}`}>
            <span>Order Info</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"profile"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <ProfileSidebar />
        </div>
        <div className="content-stage">
          <OrderInfo orderId={orderId} />
        </div>
      </div>
    </div>
  );
};

export default OrderInfoSection;
