"use client";

import Navigation from "../../../../../components/ui/common/navigation/navigation";
import "../../../../../src/styles/styles.css";
import "../../../../../src/styles/login.css";
import { useState, useEffect, act, use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";
import SettingsSidebar from "../../../../../components/ui/profile/sidebars/settingsSidebar";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../../components/ui/profile/profileTabs";
import Notifications from "../../../../../components/ui/notifications";
import Input from "../../../../../components/ui/forms/input";
import PasswordStrength from "../../../../../components/ui/forms/passwordStrength";
import SubmitButton from "../../../../../components/ui/forms/submitButton";
import { Toast, useToast } from "@/hooks/toast";
import { useForm } from "react-hook-form";
import CheckboxWithLabel from "../../../../../components/ui/forms/checkboxWithLabel";
import api from "@/api/api";
import Loader from "../../../../../components/ui/loader";
import { GoChevronRight } from "react-icons/go";
import { useTranslations } from "use-intl";

const ChangePasswordPage = () => {
  const t = useTranslations("settings");
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const { toasts, addToast, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false); // Added loading state

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const passwordValue = watch("new_password");
  useEffect(() => {}, [passwordValue]);

  const changePassword = async (data) => {
    try {
      setIsLoading(true);
      const response = await api.post("/user/change-password", data);
      return response;
    } catch (error) {
      return error;
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data) => {
    const result = await changePassword(data);
    const response = result?.data;

    if (response.statusCode === 200) {
      addToast(t("passwordChangeSuccess"), { type: "success" });
    } else {
      addToast(response.errors.error || t("failedToChangePassword"), {
        type: "error",
        heading: t("failed"),
      });
    }
  };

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
          <Link href={`/settings/security`}>
            <span>{t("security")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/settings/security/change-password`}>
            <span>{t("changePassword")}</span>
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
          <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
            <Input
              type="password"
              name="old_password"
              label={t("oldPassword")}
              placeholder={t("oldPasswordPlaceholder")}
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.old_password}
              width="full"
              {...register("old_password", {
                required: t("oldPasswordRequired"),
              })}
            />
            <Input
              type="password"
              name="new_password"
              label={t("password")}
              placeholder={t("passwordPlaceholder")}
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.password}
              width="full"
              {...register("new_password", {
                required: t("passwordRequired"),
              })}
            />
            <PasswordStrength value={passwordValue} />
            <Input
              type="password"
              name="confirm_password"
              label={t("confirmPassword")}
              placeholder={t("confirmPasswordPlaceholder")}
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.confirm_password}
              width="full"
              {...register("confirm_password", {
                required: t("pleaseConfirmPassword"),
                validate: (value) =>
                  value === passwordValue || t("passwordsDoNotMatch"),
              })}
            />
            <SubmitButton
              type="submit"
              text={isLoading ? <Loader /> : t("changePassword")}
              loading={isLoading} // Pass loading state to the button
              disabled={
                isLoading || // Disable while loading
                Object.keys(errors).length > 0 ||
                !watch("old_password") ||
                !watch("new_password") ||
                !watch("confirm_password")
              }
            />
          </form>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default ChangePasswordPage;
