import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import Backdrop from "../../../../ui/common/backdrop";
import Input from "../../../../ui/forms/input";
import { cleanAndFormat } from "@/common/commonFunctions";
import Loader from "../../../../ui/loader";

const SellerProfileEdit = () => {
  const { toasts, addToast, removeToast } = useToast();
  const [userAvatar, setUserAvatar] = useState(null);
  const [sellerProfile, setSellerProfile] = useState(null);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserInfo = async (more = false) => {
    try {
      const response = await api.get("/retailer/profile");
      const retrievedInfo = response?.data?.data || [];
      setUserInfo(retrievedInfo.basic_profile);
      setUserAvatar(retrievedInfo.retailer_profile.avatar);
      setSellerProfile(retrievedInfo.retailer_profile);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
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
    console.log("User Account Deleted");
  };

  const updateProfile = async (formData) => {
    console.log("Form Data Submitted: ", formData);
    const socials = [
      { platform: "instagram", link: formData.instagram },
      { platform: "tiktok", link: formData.tiktok },
      { platform: "x", link: formData.x },
      { platform: "youtube", link: formData.youtube },
    ];
    formData.socials = JSON.stringify(socials);
    delete formData.instagram;
    delete formData.tiktok;
    delete formData.youtube;
    delete formData.x;

    try {
      const response = await api.post(`/retailer/profile`, formData, {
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
    //formData.append("name", sellerProfile.name);
    //formData.append("socials", JSON.stringify(sellerProfile.socials));

    try {
      const response = await api.post(`/retailer/profile`, formData, {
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

      addToast("Avatar updated successfully", {
        type: "success",
        heading: "Success",
      });
    } catch (error) {
      console.error("Error updating avatar:", error);
      addToast("Failed to update avatar", {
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
      addToast("Profile updated successfully", {
        type: "success",
        heading: "Success",
      });
    } catch (error) {
      console.error("Error:", error);
      addToast("Failed to update profile", {
        type: "error",
        heading: "Error",
      });
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!userInfo) {
    return <div>Failed to load user data</div>;
  }

  return (
    <div className="profile-edit">
      <h4 className="tab-header">Edit Profile</h4>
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
            <h1>{cleanAndFormat(sellerProfile.name)}</h1>
            <span>{userInfo.email}</span>
          </div>
        </div>
        <Input
          type="text"
          name="name"
          defaultValue={sellerProfile.name}
          label="Seller Name"
          placeholder="enter seller name"
          inputThumbnail="/images/icons/user.svg"
          errors={errors.name}
          width="full"
          {...register("name", { required: "Name is required" })}
        />

        <Input
          type="url"
          name="instagram"
          label="Instagram"
          defaultValue={
            sellerProfile.socials.find(
              (social) => social.platform === "instagram"
            )
              ? sellerProfile.socials.find(
                  (social) => social.platform === "instagram"
                ).link
              : ""
          }
          placeholder="enter instagram profile link"
          inputThumbnail="/images/icons/instagram.svg"
          hasShow={false}
          errors={errors.instagram}
          width="full"
          {...register("instagram", {})}
        />
        <Input
          type="url"
          name="tiktok"
          label="TikTok"
          defaultValue={
            sellerProfile.socials.find((social) => social.platform === "tiktok")
              ? sellerProfile.socials.find(
                  (social) => social.platform === "tiktok"
                ).link
              : ""
          }
          placeholder="enter tiktok profile link"
          inputThumbnail="/images/icons/tiktok.svg"
          hasShow={false}
          errors={errors.tiktok}
          width="full"
          {...register("tiktok", {})}
        />
        <Input
          type="url"
          name="x"
          label="x (formerly Twitter)"
          defaultValue={
            sellerProfile.socials.find((social) => social.platform === "x")
              ? sellerProfile.socials.find((social) => social.platform === "x")
                  .link
              : ""
          }
          placeholder="enter x profile link"
          inputThumbnail="/images/icons/x.svg"
          hasShow={false}
          errors={errors.x}
          width="full"
          {...register("x", {})}
        />
        <Input
          type="url"
          name="youtube"
          label="Youtube"
          defaultValue={
            sellerProfile.socials.find(
              (social) => social.platform === "youtube"
            )
              ? sellerProfile.socials.find(
                  (social) => social.platform === "youtube"
                ).link
              : ""
          }
          placeholder="enter youtube profile link"
          inputThumbnail="/images/icons/youtube.svg"
          hasShow={false}
          errors={errors.youtube}
          width="full"
          {...register("youtube", {})}
        />

        <hr />

        <div className="d-acct">
          <span onClick={toggleRemovalDisplay}>Delete Account Profile</span>
          <img src="/images/icons/arrow-right.svg" alt="arrow-right" />
        </div>

        <div className="submit">
          <button type="submit">Save</button>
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
              <h4>Delete Account</h4>
              <span>Are you sure you want to delete your account?</span>
            </div>
            <div className="btn-group">
              <button
                className="dcancel"
                onClick={() => toggleRemovalDisplay(null)}
              >
                Cancel
              </button>
              <button className="dcommit" onClick={deactivateAccount}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SellerProfileEdit;
