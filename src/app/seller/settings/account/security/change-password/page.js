"use client";

import "../../../../../../../src/styles/styles.css";
import "../../../../../../../src/styles/login.css";
import { useState, useEffect, act } from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

import AdminNavigation from "../../../../../../../components/admin/navigation/adminNavigation";
import AdminSidebar from "../../../../../../../components/admin/sidebar/sidebar";
import AdminProfileSidebar from "../../../../../../../components/admin/settings/sidebars/profileSidebar";
import ProfileEdit from "../../../../../../../components/ui/profile/contents/profileEdit";
import AdminProfileEdit from "../../../../../../../components/admin/settings/content/profile/profileEdit";
import AdminAccountSidebar from "../../../../../../../components/admin/settings/sidebars/accountSidebar";
import AdminNotifications from "../../../../../../../components/admin/settings/content/account/adminNotifications";
import Input from "../../../../../../../components/ui/forms/input";
import api from "@/api/api";
import { Toast, useToast } from "@/hooks/toast";
import { useForm } from "react-hook-form";
import PasswordStrength from "../../../../../../../components/ui/forms/passwordStrength";
import SubmitButton from "../../../../../../../components/ui/forms/submitButton";
import SellerSidebar from "../../../../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../../../../components/seller/navigation/sellerNavigation";

const EditProfile = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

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
      setTimeout(() => {
        router.push("/admin/settings/account/security");
      }, 1500);
    } else {
      addToast(response.errors.error || "Failed to change password", {
        type: "error",
        heading: "Failed",
      });
    }
  };

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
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
              <div
                className="active"
                onClick={() => router.push("/admin/settings/account")}
              >
                Account Settings
              </div>
              <div onClick={() => router.push("/admin/settings/information")}>
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <AdminAccountSidebar />
            </div>
            <div className="content-stage">
              <h4 className="tab-header">Security</h4>
              <form
                style={{ maxWidth: "500px" }}
                className="signup-form"
                onSubmit={handleSubmit(onSubmit)}
              >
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
                  text={isLoading ? "Loading" : "Change Password"}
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
        </div>
      </main>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default EditProfile;
