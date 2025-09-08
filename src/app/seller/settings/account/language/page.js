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

import AdminNavigation from "../../../../../../components/admin/navigation/adminNavigation";
import AdminSidebar from "../../../../../../components/admin/sidebar/sidebar";
import AdminProfileSidebar from "../../../../../../components/admin/settings/sidebars/profileSidebar";
import ProfileEdit from "../../../../../../components/ui/profile/contents/profileEdit";
import AdminProfileEdit from "../../../../../../components/admin/settings/content/profile/profileEdit";
import AdminAccountSidebar from "../../../../../../components/admin/settings/sidebars/accountSidebar";
import AdminNotifications from "../../../../../../components/admin/settings/content/account/adminNotifications";
import Language from "../../../../../../components/ui/profile/language";
import SellerSidebar from "../../../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../../../components/seller/navigation/sellerNavigation";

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
              <div onClick={() => router.push("/admin/settings/profile")}>
                Profile
              </div>
              <div
                className="active"
                onClick={() => router.push("/admin/settings/account")}
              >
                Account Settings
              </div>
              <div onClick={() => router.push("/admin/settings/information")}>
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <AdminAccountSidebar />
            </div>
            <div className="content-stage" style={{ maxWidth: "500px" }}>
              <Language />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
