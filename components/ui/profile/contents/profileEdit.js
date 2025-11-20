import { useForm } from "react-hook-form";
import Input from "../../forms/input";
import { useEffect, useState } from "react";
import Backdrop from "../../common/backdrop";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import { cleanAndFormat } from "@/common/commonFunctions";
import Loader from "../../loader";
import { useTranslations } from "next-intl";

const ProfileEdit = () => {
  const t = useTranslations("editProfile");
  const { toasts, addToast, removeToast } = useToast();
  const [userAvatar, setUserAvatar] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserInfo = async (more = false) => {
    try {
      const response = await api.get("/user/profile");
      const retrievedInfo = response?.data?.data || [];
      setUserInfo(retrievedInfo.basic_profile);
      setUserAvatar(retrievedInfo.basic_profile.avatar);
    } catch (error) {
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: userInfo || {}, // Set default values when userInfo is available
  });

  const [showAlert, setShowAlert] = useState();
  const toggleRemovalDisplay = (id) => {
    setShowAlert(!showAlert);
  };
  const deactivateAccount = () => {
    //User Account Deleted
  };

  const updateProfile = async (formData) => {
    try {
      const response = await api.post(`/user/profile`, formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Important for file uploads
        },
      });
      return response.data;
    } catch (error) {
      throw error; // Throw error to be caught in onSubmit
    }
  };

  const updateUserAvatar = async (formData) => {
    try {
      const response = await api.post(`/user/avatar`, formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Important for file uploads
        },
      });
      return response.data;
    } catch (error) {
      throw error; // Throw error to be caught in onSubmit
    }
  };

  const handleUserAvatar = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      await updateUserAvatar(formData);
      fetchUserInfo(); // Refresh user data to show new avatar

      addToast(t("avatarUploadSuccess"), {
        type: "success",
        heading: t("success"),
      });
    } catch (error) {
      addToast(t(""), {
        type: "error",
        heading: "Error",
      });
    }
  };

  const editProfile = async (data) => {
    try {
      const response = await updateProfile(data);
      fetchUserInfo();
      // Show success message
      addToast(t("profileUpdateSuccess"), {
        type: "success",
        heading: t("success"),
      });
    } catch (error) {
      addToast(t("failedToUpdateProfile"), {
        type: "error",
        heading: t("error"),
      });
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!userInfo) {
    return <div>{t("failedToLoadUserData")}</div>;
  }

  return (
    <div className="profile-edit">
      <h4 className="tab-header">{t("editProfile")}</h4>

      <form onSubmit={handleSubmit(editProfile)}>
        <div className="profile-card">
          <div className="thumbnail">
            <img
              src={userAvatar ? userAvatar : "/images/illustrations/avatar.png"}
              alt="avatar"
            />
            <div className="change-avatar">
              <label htmlFor="avatar">
                <img src="/images/icons/camera-circle.png" alt="camera" />
              </label>
              <input
                type="file"
                name="avatar"
                id="avatar"
                onChange={handleUserAvatar} // Changed from onInput to onChange
                accept="image/*" // Add this to restrict to image files
              />
            </div>
          </div>
          <div className="details">
            <h1>{cleanAndFormat(userInfo.name)}</h1>
            <span>{userInfo.email}</span>
          </div>
        </div>
        <Input
          type="text"
          name="name"
          defaultValue={userInfo.name}
          label={t("fullName")}
          placeholder={t("fullNamePlaceholder")}
          inputThumbnail="/images/icons/user.svg"
          errors={errors.name}
          width="full"
          {...register("name", {
            required: t("fullNameRequired"),
          })}
        />
        <Input
          type="email"
          id="email"
          name="email"
          label={t("email")}
          defaultValue={userInfo.email}
          placeholder={t("emailPlaceholder")}
          inputThumbnail="/images/icons/mail.svg"
          hasShow={false}
          errors={errors.email}
          disabled={true}
          width="full"
          {...register("email", {
            required: t("emailRequired"),
            pattern: {
              value: /^\S+@\S+$/i,
              message: t("invalidEmail"),
            },
          })}
        />

        <hr />

        <div className="d-acct">
          <span onClick={toggleRemovalDisplay}>{t("deleteAccount")}</span>
          <img src="/images/icons/arrow-right.svg" alt="arrow-right" />
        </div>

        <div className="submit">
          <button type="submit">{t("save")}</button>
        </div>
      </form>
      <div className={`modaly cart-remove ${showAlert ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div className="body">
              <div>
                <img src="/images/icons/alert-fill.svg" />
              </div>
              <h4>{t("deleteAccount")}</h4>
              <span>{t("areYouSureDeleteAccount")}</span>
            </div>
            <div className="btn-group">
              <button
                className="dcancel"
                onClick={() => toggleRemovalDisplay(null)}
              >
                {t("cancel")}
              </button>
              <button className="dcommit" onClick={deactivateAccount}>
                {t("confirm")}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default ProfileEdit;
