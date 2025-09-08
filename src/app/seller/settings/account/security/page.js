"use client";

import "../../../../../../src/styles/styles.css";
import "../../../../../../src/styles/login.css";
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
import Input from "../../../../../../components/ui/forms/input";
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
  const passwordValue = "$Fjdh1JaIO";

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
            <div className="content-stage">
              <h4 className="tab-header">Security</h4>
              <form className="signup-form" style={{ maxWidth: "500px" }}>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  label="Password"
                  disabled={true}
                  value={passwordValue}
                  placeholder="enter password"
                  inputThumbnail="/images/icons/lock.svg"
                  hasShow={true}
                  width="full"
                />
                <div className="pass-strength">
                  <div className="progress-bars">
                    <span className="green"></span>
                    <span className="green"></span>
                    <span className="green"></span>
                  </div>
                  <span>Must contain at least;</span>
                  <div className="criterias">
                    <div>
                      <img src="/images/icons/checkmark-green.svg" />
                      <span>At least 1 uppercase</span>
                    </div>
                    <div>
                      <img src="/images/icons/checkmark-green.svg" />
                      <span>At least 1 number</span>
                    </div>
                    <div>
                      <img src="/images/icons/checkmark-green.svg" />
                      <span>At least 8 characters</span>
                    </div>
                  </div>
                </div>
                <div className="linkButton">
                  <span
                    onClick={() =>
                      router.push(
                        "/admin/settings/account/security/change-password"
                      )
                    }
                    type="submit"
                    text="Change Password"
                  >
                    Change Password
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
