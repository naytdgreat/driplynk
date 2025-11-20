"use client";

import Navigation from "../../../../components/ui/common/navigation/navigation";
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
import ThreeDAvatar from "../../../../components/ui/profile/contents/threeDAvatar";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../components/ui/profile/profileTabs";
import api from "@/api/api";
import Loader from "../../../../components/ui/loader";
import { Toast, useToast } from "@/hooks/toast";
import { GoChevronRight } from "react-icons/go";
import { useTranslations } from "next-intl";

const ThreeDAvatarPage = () => {
  const t = useTranslations("threeDAvatar");
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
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

  const [bodyData, setBodyData] = useState(null);

  const fetchUserInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/profile");
      const retrievedInfo = response?.data?.data || [];
      setBodyData(retrievedInfo.body_data);
    } catch (error) {
      if (error.response.data.statusCode === 400) {
        addToast(error.response.data.message, {
          type: "error",
          heading: "Email not verified",
        });
      }
      return;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);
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
          <Link href={`/profile`}>
            <span>{t("profile")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/profile/3d-avatar`}>
            <span>{t("3DAvatar")}</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"profile"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <ProfileSidebar />
        </div>
        <div className="content-stage">
          {loading ? <Loader /> : <ThreeDAvatar bodyData={bodyData} />}
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default ThreeDAvatarPage;
