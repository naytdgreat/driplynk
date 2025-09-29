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
            <span>Infomation</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information/user-agreement`}>
            <span>User Agreement</span>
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
            <h3>
              User Agreement <br /> (Terms of Use)
            </h3>
            <h4>Effective Date: [Insert Date]</h4>
            <p>
              Welcome to DripLynk! By using our services, you agree to be bound
              by the following terms:
            </p>
            <h4>1. Acceptance of Terms</h4>
            <p>
              By creating an account, browsing, or making a purchase, you agree
              to comply with these terms and all applicable laws.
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
                All try-on previews are for visual guidance only and not exact
                fit guarantees.
              </li>
              <li>
                You consent to DripLynk analyzing uploaded images to generate
                personalized recommendations
              </li>
            </ul>
            <h4>4. Intellectual Property</h4>
            <ul>
              <li>
                All site content, AI systems, logos, and branding are owned by
                DripLynk.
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
              We reserve the right to suspend or terminate accounts violating
              these terms.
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
  );
};

export default EditProfile;
