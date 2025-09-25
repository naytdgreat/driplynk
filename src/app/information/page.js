"use client";

import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";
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
import InformationSidebar from "../../../components/ui/profile/sidebars/informationSidebar";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../components/ui/profile/profileTabs";
import { BiChevronRight } from "react-icons/bi";
import { BsFacebook, BsInstagram, BsTwitterX, BsYoutube } from "react-icons/bs";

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
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          <Link href={`/profile`}>
            <span>Profile</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          <Link href={`/profile/edit-profile`}>
            <span>Edit Profile</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"information"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <InformationSidebar />
        </div>
        <div className="content-stage">
          <div className="about">
            <h4>About Dryplynk</h4>
            <div className="links">
              <div onClick={() => router.push("/information/customer-support")}>
                <span>Customer Support</span>
                <BiChevronRight />
              </div>
              <div onClick={() => router.push("/information/user-agreement")}>
                <span>User Agreement</span>
                <BiChevronRight />
              </div>
              <div onClick={() => router.push("/information/privacy-policy")}>
                <span>Privacy Policy</span>
                <BiChevronRight />
              </div>
            </div>
            <div className="socials-follow">
              <span>Follow us on:</span>
              <div>
                <BsTwitterX />
                <BsInstagram />
                <BsYoutube />
                <BsFacebook />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
