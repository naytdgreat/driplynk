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

const ChangePasswordPage = () => {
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
      addToast("Password changed successfully", { type: "success" });
    } else {
      addToast(response.errors.error || "Failed to change password", {
        type: "error",
        heading: "Failed",
      });
    }
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <Link href={`/`}>
            <span>Shop</span>
            <GoChevronRight />
          </Link>
          <Link href={`/settings`}>
            <span>Settings</span>
            <GoChevronRight />
          </Link>
          <Link href={`/settings/security`}>
            <span>Security</span>
            <GoChevronRight />
          </Link>
          <Link href={`/settings/security/change-password`}>
            <span>Change Password</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"settings"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          <SettingsSidebar />
        </div>
        <div className="content-stage">
          <h4 className="tab-header">Security</h4>
          <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
            <Input
              type="password"
              name="old_password"
              label="Old Password"
              placeholder="enter old  password"
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.old_password}
              width="full"
              {...register("old_password", {
                required: "Old Password is required",
              })}
            />
            <Input
              type="password"
              name="new_password"
              label="Password"
              placeholder="enter password"
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.password}
              width="full"
              {...register("new_password", {
                required: "Password is required",
              })}
            />
            <PasswordStrength value={passwordValue} />
            <Input
              type="password"
              name="confirm_password"
              label="Confirm Password"
              placeholder="re-enter password"
              inputThumbnail="/images/icons/lock.svg"
              hasShow={true}
              errors={errors.confirm_password}
              width="full"
              {...register("confirm_password", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === passwordValue || "Passwords do not match",
              })}
            />
            <SubmitButton
              type="submit"
              text={isLoading ? <Loader /> : "Change Password"}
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
