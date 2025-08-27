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
import InformationSidebar from "../../../../../../components/admin/settings/sidebars/informationSidebar";
import { BiArrowBack } from "react-icons/bi";
import Link from "next/link";

const EditProfile = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated, router]);

  // Rest of your code...

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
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
              <div onClick={() => router.push("/admin/settings/account")}>
                Account Settings
              </div>
              <div
                className="active"
                onClick={() => router.push("/admin/settings/information")}
              >
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <InformationSidebar />
            </div>
            <div className="content-stage" style={{ maxWidth: "500px" }}>
              <div className="about-info">
                <div className="backlink">
                  <BiArrowBack
                    onClick={() => router.push("/admin/settings/information/")}
                  />
                </div>
                <h3>Customer Support</h3>
                <h4>Need help? We’ve got you.</h4>
                <p>
                  At DripLynk, we’re committed to providing you with a seamless
                  and enjoyable shopping experience. Whether you're trying on
                  virtually or tracking your order, our support team is here to
                  assist.
                </p>
                <h4>Contact Us</h4>
                <ul>
                  <li>
                    <strong>Message Box</strong> Available 9 AM – 6 PM (Mon–Sat)
                    via the app or website.
                  </li>
                  <li>
                    <strong>Email:</strong> support@driplynk.com
                  </li>
                </ul>
                <h4>Common Issues We Handle</h4>
                <ul>
                  <li>Order tracking or delivery delays</li>
                  <li>Virtual Try-On troubleshooting</li>
                  <li>Sizing and fit guidance</li>
                  <li>Payments or refund inquiries</li>
                  <li>Account access issues</li>
                </ul>
                <h4>Help Center</h4>
                <ul>
                  <li>FAQs</li>
                  <li>Step-by-step guides</li>
                  <li>Product retunrs and size policies</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
