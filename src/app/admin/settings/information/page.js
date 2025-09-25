"use client";

import "../../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";

import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

import AdminNavigation from "../../../../../components/admin/navigation/adminNavigation";
import AdminSidebar from "../../../../../components/admin/sidebar/sidebar";
import AdminProfileSidebar from "../../../../../components/admin/settings/sidebars/profileSidebar";
import ProfileEdit from "../../../../../components/ui/profile/contents/profileEdit";
import AdminProfileEdit from "../../../../../components/admin/settings/content/profile/profileEdit";
import { BiChevronRight } from "react-icons/bi";
import { BsFacebook, BsInstagram, BsTwitterX, BsYoutube } from "react-icons/bs";
import InformationSidebar from "../../../../../components/admin/settings/sidebars/informationSidebar";

const EditProfile = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (user) {
      if (!user.roles.includes("admin")) {
        permanentRedirect("/");
      }
    } else {
      permanentRedirect("/");
    }
  }, []);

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
            <div className="content-stage">
              <div className="about">
                <h4>About Dryplynk</h4>
                <div className="links">
                  <div
                    onClick={() =>
                      router.push(
                        "/admin/settings/information/customer-support"
                      )
                    }
                  >
                    <span>Customer Support</span>
                    <BiChevronRight />
                  </div>
                  <div
                    onClick={() =>
                      router.push("/admin/settings/information/user-agreement")
                    }
                  >
                    <span>User Agreement</span>
                    <BiChevronRight />
                  </div>
                  <div
                    onClick={() =>
                      router.push("/admin/settings/information/privacy-policy")
                    }
                  >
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
      </main>
    </div>
  );
};

export default EditProfile;
