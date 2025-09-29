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
          <Link href={`/information/customer-support`}>
            <span>Customer Support</span>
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
            <h3>Customer Support</h3>
            <h4>Need help? We’ve got you.</h4>
            <p>
              At DripLynk, we’re committed to providing you with a seamless and
              enjoyable shopping experience. Whether you're trying on virtually
              or tracking your order, our support team is here to assist.
            </p>
            <h4>Contact Us</h4>
            <ul>
              <li>
                <strong>Message Box</strong> Available 9 AM – 6 PM (Mon–Sat) via
                the app or website.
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
            <div className="message">
              <button
                onClick={() =>
                  router.push("/information/customer-support/message")
                }
              >
                Message Box
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
