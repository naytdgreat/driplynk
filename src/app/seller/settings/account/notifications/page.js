"use client";

import "../../../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

import AdminAccountSidebar from "../../../../../../components/seller/settings/sidebars/accountSidebar";
import AdminNotifications from "../../../../../../components/seller/settings/content/account/adminNotifications";
import SellerSidebar from "../../../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../../../components/seller/navigation/sellerNavigation";
import Notifications from "../../../../../../components/ui/notifications";

const EditProfile = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  // Rest of your code...

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
        <div className="content">
          <div className="top-head">
            <div className="left">
              <h2>Settings</h2>
              <span>Personalize your account</span>
            </div>
          </div>
          <div className="profile-tabs admin">
            <div className="container">
              <div onClick={() => router.push("/seller/settings/profile")}>
                Profile
              </div>
              <div
                className="active"
                onClick={() => router.push("/seller/settings/account")}
              >
                Account Settings
              </div>
              <div onClick={() => router.push("/seller/settings/information")}>
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <AdminAccountSidebar />
            </div>
            <div className="content-stage">
              <h4>Notifications</h4>
              <Notifications full={true} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
