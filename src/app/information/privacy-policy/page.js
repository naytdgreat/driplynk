"use client";

import Navigation from "../../../../components/ui/common/navigation/navigation";
import Input from "../../../../components/ui/forms/input";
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
import ProfileEdit from "../../../../components/ui/profile/contents/profileEdit";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../components/ui/profile/profileTabs";
import { BiArrowBack } from "react-icons/bi";
import { GoChevronRight } from "react-icons/go";

const EditProfile = () => {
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
            <GoChevronRight />
          </Link>
          <Link href={`/information`}>
            <span>Information</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information/privacy-policy`}>
            <span>Privacy Policy</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"information"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <InformationSidebar />
        </div>
        <div className="content-stage">
          <div className="about-info">
            <div className="backlink">
              <BiArrowBack onClick={() => router.push("/information")} />
            </div>
            <h3>Privacy Policy</h3>
            <h4>Your data, your rules. We protect it</h4>
            <h4>Last Updated: [Insert Date]</h4>
            <p>
              At DripLynk, privacy isn’t just a policy — it’s a priority. Here's
              how we handle your personal data.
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
                We use trusted partners like Stripe and cloud hosting providers.
              </li>
              <li>We do not sell your data to third parties.</li>
              <li>Retailers only receive necessary order fulfillment data.</li>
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
              DripLynk is not intended for users under 13 years of age. We do
              not knowingly collect data from minors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
