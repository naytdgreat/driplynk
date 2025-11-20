"use client";

import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";
import "../../../../src/styles/login.css";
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
import Input from "../../../../components/ui/forms/input";
import PasswordStrength from "../../../../components/ui/forms/passwordStrength";
import SubmitButton from "../../../../components/ui/forms/submitButton";
import { GoChevronRight } from "react-icons/go";
import { useTranslations } from "use-intl";

const SecurityPage = () => {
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
  const passwordValue = "$Fjdh1JaIO";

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
          <Link href={`/profile/security`}>
            <span>{t("security")}</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"settings"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <SettingsSidebar />
        </div>
        <div className="content-stage">
          <h4 className="tab-header">{t("security")}</h4>
          <form className="signup-form">
            <Input
              type="password"
              id="password"
              name="password"
              label={t("password")}
              disabled={true}
              value={passwordValue}
              placeholder={t("passwordPlaceholder")}
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              width="full"
            />
            <div className="pass-strength">
              <div className="progress-bars">
                <span className="green"></span>
                <span className="green"></span>
                <span className="green"></span>
              </div>
              <span>{t("mustContain")};</span>
              <div className="criterias">
                <div>
                  <img src="/images/icons/checkmark-green.svg" />
                  <span>{t("atLeastUppercase")}</span>
                </div>
                <div>
                  <img src="/images/icons/checkmark-green.svg" />
                  <span>{t("atLeastNumber")}</span>
                </div>
                <div>
                  <img src="/images/icons/checkmark-green.svg" />
                  <span>{t("atLeastCharacters")}</span>
                </div>
              </div>
            </div>
            <div className="linkButton">
              <span
                onClick={() =>
                  router.push("/settings/security/change-password")
                }
                type="submit"
                text={t("changePassword")}
              >
                {t("changePassword")}
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SecurityPage;
