"use client";

import "../../../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveProfileTab } from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Toast, useToast } from "@/hooks/toast";
import AdminProfileSidebar from "../../../../../../components/seller/settings/sidebars/profileSidebar";
import { PiPlusLight } from "react-icons/pi";
import AdminCard from "../../../../../../components/admin/adminCard";
import api from "@/api/api";
import AddSubAdmin from "../../../../../../components/seller/addSubAdmin";
import SellerSidebar from "../../../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../../../components/seller/navigation/sellerNavigation";
import { useForm } from "react-hook-form";
import Input from "../../../../../../components/ui/forms/input";
import { RiStarSmileLine } from "react-icons/ri";
import { FaInstagramSquare, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Loader from "../../../../../../components/ui/loader";

const SellerVerification = () => {
  const { toasts, addToast, removeToast } = useToast();
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  // Rest of your code...
  const [userAvatar, setUserAvatar] = useState(null);

  const [loading, setLoading] = useState(true);
  const [sellerProfile, setSellerProfile] = useState(null);

  const fetchUserInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/retailer/profile");
      const retrievedInfo = response?.data?.data || [];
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
    defaultValues: sellerProfile || {}, // Set default values when userInfo is available
  });

  const verifySeller = async (data) => {
    try {
      const response = await api.get(`/retailer/verify/${data.kvk_number}`);
      console.log(response.data.data);
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, { type: "error" });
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
              <div className="active">Profile</div>
              <div
                onClick={() => router.push("/seller/settings/account")}
                className=""
              >
                Account Settings
              </div>
              <div
                onClick={() => router.push("/seller/settings/information")}
                className=""
              >
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <AdminProfileSidebar />
            </div>
            <div className="content-stage">
              <div className="profile-edit">
                <h4 className="tab-header">Verification</h4>
                {loading ? (
                  <Loader />
                ) : sellerProfile ? (
                  <div
                    style={{ width: "100%", marginBottom: "20px" }}
                    className="badge-verify"
                  >
                    <header>
                      <RiStarSmileLine />
                      <h4>Verification Badge</h4>
                    </header>
                    {sellerProfile.status === "verified" &&
                      sellerProfile.category === "SR" && (
                        <div className="verified">
                          {/* <h4>{seller.name}</h4> */}
                          <span>Verified</span>
                          <div
                            style={{ width: "auto" }}
                            className="badge-container"
                          >
                            <img
                              className="verified-badge"
                              src="/images/illustrations/verified-badge.png"
                            />
                            <div>
                              <span>
                                <img
                                  style={{ width: "85px", height: "85px" }}
                                  className="retailer-logo"
                                  src={
                                    sellerProfile.avatar
                                      ? sellerProfile.avatar
                                      : "/images/illustrations/nike-logo.png"
                                  }
                                />
                              </span>
                            </div>
                          </div>
                          <div className="socials">
                            {(() => {
                              const instagram = sellerProfile.socials.find(
                                (social) => social.platform === "instagram"
                              );
                              return (
                                instagram && (
                                  <FaInstagramSquare
                                    onClick={() =>
                                      window.open(instagram.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const tiktok = sellerProfile.socials.find(
                                (social) => social.platform === "tiktok"
                              );
                              return (
                                tiktok && (
                                  <FaTiktok
                                    onClick={() =>
                                      window.open(tiktok.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const twitter = sellerProfile.socials.find(
                                (social) => social.platform === "x"
                              );
                              return (
                                twitter && (
                                  <FaXTwitter
                                    onClick={() =>
                                      window.open(twitter.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const youtube = sellerProfile.socials.find(
                                (social) => social.platform === "youtube"
                              );
                              return (
                                youtube && (
                                  <FaYoutube
                                    onClick={() =>
                                      window.open(youtube.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}
                          </div>
                        </div>
                      )}
                    {sellerProfile.status === "verified" &&
                      sellerProfile.category === "API" && (
                        <div className="verified">
                          {/* <h4>{seller.name}</h4> */}
                          <span>Verified</span>
                          <div
                            style={{ width: "auto" }}
                            className="badge-container"
                          >
                            <img
                              className="verified-badge"
                              src="/images/illustrations/verified-api.png"
                            />
                            <div>
                              <span>
                                <img
                                  style={{ width: "85px", height: "85px" }}
                                  className="retailer-logo"
                                  src={
                                    sellerProfile.avatar
                                      ? sellerProfile.avatar
                                      : "/images/illustrations/nike-logo.png"
                                  }
                                />
                              </span>
                            </div>
                          </div>
                          <div className="socials">
                            {(() => {
                              const instagram = sellerProfile.socials.find(
                                (social) => social.platform === "instagram"
                              );
                              return (
                                instagram && (
                                  <FaInstagramSquare
                                    onClick={() =>
                                      window.open(instagram.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const tiktok = sellerProfile.socials.find(
                                (social) => social.platform === "tiktok"
                              );
                              return (
                                tiktok && (
                                  <FaTiktok
                                    onClick={() =>
                                      window.open(tiktok.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const twitter = sellerProfile.socials.find(
                                (social) => social.platform === "x"
                              );
                              return (
                                twitter && (
                                  <FaXTwitter
                                    onClick={() =>
                                      window.open(twitter.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}

                            {(() => {
                              const youtube = sellerProfile.socials.find(
                                (social) => social.platform === "youtube"
                              );
                              return (
                                youtube && (
                                  <FaYoutube
                                    onClick={() =>
                                      window.open(youtube.link, "_blank")
                                    }
                                  />
                                )
                              );
                            })()}
                          </div>
                        </div>
                      )}

                    {sellerProfile.status !== "verified" && (
                      <div className="unverified">
                        <img src="/images/illustrations/unverified.png" />
                        <span>Verify brand</span>
                      </div>
                    )}
                  </div>
                ) : null}

                <form onSubmit={handleSubmit(verifySeller)}>
                  <Input
                    type="text"
                    name="kvk_number"
                    defaultValue={sellerProfile?.kvk_number || ""}
                    label="KVK Number"
                    placeholder="enter kvk number"
                    inputThumbnail="/images/icons/user.svg"
                    errors={errors.kvk_number}
                    width="full"
                    {...register("kvk_number", {
                      required: "KVK Number is required",
                    })}
                  />
                  <hr />
                  <div className="submit">
                    <button type="submit">Save</button>
                  </div>
                </form>
                <Toast toasts={toasts} removeToast={removeToast} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SellerVerification;
