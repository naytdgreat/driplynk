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
                <h3>
                  User Agreement <br /> (Terms of Use)
                </h3>
                <h4>Effective Date: [Insert Date]</h4>
                <p>
                  Welcome to DripLynk! By using our services, you agree to be
                  bound by the following terms:
                </p>
                <h4>1. Acceptance of Terms</h4>
                <p>
                  By creating an account, browsing, or making a purchase, you
                  agree to comply with these terms and all applicable laws.
                </p>
                <h4>2. Use of the Platform</h4>

                <ul>
                  <li>You must be 13 years or older to create an account.</li>
                  <li>
                    You are responsible for all activities under your account.
                  </li>
                  <li>
                    You may not use the platform for illegal or unauthorized
                    purposes.
                  </li>
                </ul>
                <h4>3. Virtual Try-On & Personalization</h4>
                <ul>
                  <li>
                    All try-on previews are for visual guidance only and not
                    exact fit guarantees.
                  </li>
                  <li>
                    You consent to DripLynk analyzing uploaded images to
                    generate personalized recommendations
                  </li>
                </ul>
                <h4>4. Intellectual Property</h4>
                <ul>
                  <li>
                    All site content, AI systems, logos, and branding are owned
                    by DripLynk.
                  </li>
                  <li>
                    You may not copy, reuse, or distribute our assets without
                    permission.
                  </li>
                </ul>
                <h4>5. Returns & Refunds</h4>
                <ul>
                  <li>
                    Refer to our Returns Policy for eligibility and processing.
                  </li>
                  <li>
                    Refunds are processed via the original payment method within
                    5–10 business days.
                  </li>
                </ul>
                <h4>6. Account Termination</h4>
                <p>
                  We reserve the right to suspend or terminate accounts
                  violating these terms.
                </p>
                <h4>7. Updates to Terms</h4>
                <p>
                  DripLynk may update this agreement periodically. Continued use
                  implies acceptance of the revised terms.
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
