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
  const t = useTranslations("userAgreement");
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
          <Link href={`/information/user-agreement`}>
            <span>{t("userAgreement")}</span>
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
              {t("userAgreement")} <br /> ({t("termsOfUse")})
            </h3>
            <h4>{t("effectiveDate")}</h4>
            <p>{t("paragraph1")}</p>
            <h4>{t("h4One")}</h4>
            <p>{t("paragraph2")}</p>
            <h4>{t("h4Two")}</h4>

            <ul>
              <li>{t("listOne1")}</li>
              <li>{t("listOne2")}</li>
              <li>{t("listOne3")}</li>
            </ul>
            <h4>{t("h4Three")}</h4>
            <ul>
              <li>{t("listTwo1")}</li>
              <li>{t("listTwo2")}</li>
            </ul>
            <h4>{t("h4Four")}</h4>
            <ul>
              <li>{t("listThree1")}</li>
              <li>{t("listThree2")}</li>
            </ul>
            <h4>{t("h4Five")}</h4>
            <ul>
              <li>{t("listFour1")}</li>
              <li>{t("listFour2")}</li>
            </ul>
            <h4>{t("h4Six")}</h4>
            <p>{t("paragraph3")}</p>
            <h4>{t("h4Seven")}</h4>
            <p>{t("paragraph4")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
