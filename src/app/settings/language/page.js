"use client";

import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";
import SettingsSidebar from "../../../../components/ui/profile/sidebars/settingsSidebar";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../components/ui/profile/profileTabs";
import Notifications from "../../../../components/ui/notifications";
import Language from "../../../../components/ui/profile/language";
import { GoChevronRight } from "react-icons/go";
import { useTranslations } from "next-intl";

const NotificationsPage = () => {
  const t = useTranslations("settings");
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
          <Link href={`/settings`}>
            <span>{t("settings")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/settings/language`}>
            <span>{t("language")}</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"settings"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <SettingsSidebar />
        </div>
        <div className="content-stage">
          <Language />
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
