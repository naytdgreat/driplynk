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
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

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
                <h3>Privacy Policy</h3>
                <h4>Your data, your rules. We protect it</h4>
                <h4>Last Updated: [Insert Date]</h4>
                <p>
                  At DripLynk, privacy isn’t just a policy — it’s a priority.
                  Here's how we handle your personal data.
                </p>
                <h4>1. What We Collect</h4>
                <ul>
                  <li>Name, email, phone number</li>
                  <li>Uploaded profile images (for Virtual Try-On)</li>
                  <li>Body measurements (optional)</li>
                  <li>Browsing behavior and preferences</li>
                  <li>Payment and order details (via Stripe)</li>
                </ul>
                <h4>2. How We Use It</h4>
                <ul>
                  <li>To personalize your shopping experience</li>
                  <li>To enhance product fit recommendations</li>
                  <li>To process orders and payments</li>
                  <li>For customer support and engagement</li>
                  <li>For analytics and platform improvement</li>
                </ul>
                <h4>3. Sharing with Third Partiess</h4>
                <ul>
                  <li>
                    We use trusted partners like Stripe and cloud hosting
                    providers.
                  </li>
                  <li>We do not sell your data to third parties.</li>
                  <li>
                    Retailers only receive necessary order fulfillment data.
                  </li>
                </ul>
                <h4>4. Your Control</h4>
                <ul>
                  <li>You can update or delete your profile anytime.</li>
                  <li>
                    You may opt-out of promotional emails or push notifications.
                  </li>
                  <li>
                    You can request a full data export or deletion by contacting
                    privacy@driplynk.com.
                  </li>
                </ul>
                <h4>5. Data Security</h4>
                <ul>
                  <li>Encrypted storage of sensitive data</li>
                  <li>Regular vulnerability scans and updates</li>
                  <li>Secure access control for admin and developer tools</li>
                </ul>
                <h4>6. Children’s Privacy</h4>
                <p>
                  DripLynk is not intended for users under 13 years of age. We
                  do not knowingly collect data from minors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;
