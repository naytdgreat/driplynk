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
import { useTranslations } from "next-intl";

const EditProfile = () => {
  const t = useTranslations("customerSupport");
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
            <span>{t("shop")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information`}>
            <span>{t("information")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information/customer-support`}>
            <span>{t("customerSupport")}</span>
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
            <h3>{t("customerSupport")}</h3>
            <h4>{t("needHelp")}</h4>
            <p>{t("paragraph1")}</p>
            <h4>{t("contactUs")}</h4>
            <ul>
              <li>
                <strong>{t("messageBox")}</strong> {t("available")}
              </li>
              <li>
                <strong>{t("email")}:</strong> {t("supportEmail")}
              </li>
            </ul>
            <h4>{t("commonIssues")}</h4>
            <ul>
              <li>{t("issue1")}</li>
              <li>{t("issue2")}</li>
              <li>{t("issue3")}</li>
              <li>{t("issue4")}</li>
              <li>{t("issue5")}</li>
            </ul>
            <h4>{t("helpCenter")}</h4>
            <ul>
              <li>{t("helpCenterItem1")}</li>
              <li>{t("helpCenterItem2")}</li>
              <li>{t("helpCenterItem3")}</li>
            </ul>
            <div className="message">
              <button
                onClick={() =>
                  router.push("/information/customer-support/message")
                }
              >
                {t("messageBox")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
