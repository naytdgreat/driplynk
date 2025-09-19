"use client";

import "../../../../../../../src/styles/styles.css";
import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { BiArrowBack } from "react-icons/bi";
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import Input from "../../../../../../../components/ui/forms/input";
import Textarea from "../../../../../../../components/ui/forms/textarea";
import SubmitButton from "../../../../../../../components/ui/forms/submitButton";
import SellerSidebar from "../../../../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../../../../components/seller/navigation/sellerNavigation";
import InformationSidebar from "../../../../../../../components/seller/settings/sidebars/informationSidebar";
import Loader from "../../../../../../../components/ui/loader";

const EditProfile = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const [isLoading, setIsLoading] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated, router]);

  const {
    register,
    watch,
    handleSubmit,
    reset, // Get the reset function from useForm
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    setIsLoading(true); // Set loading to true when submission starts
    try {
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1" + "/api/contact-support",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();
      if (result.statusCode === 200) {
        // Reset the form after successful submission
        reset();
        addToast(result.message, { type: "success" });
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      console.error("Error:", error);
      addToast(error, { type: "error" });
    } finally {
      setIsLoading(false); // Set loading to false when submission completes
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
              <div onClick={() => router.push("/seller/settings/profile")}>
                Profile
              </div>
              <div onClick={() => router.push("/seller/settings/account")}>
                Account Settings
              </div>
              <div
                className="active"
                onClick={() => router.push("/seller/settings/information")}
              >
                Information
              </div>
            </div>
          </div>
          <div style={{ padding: "0px" }} className="pro-content">
            <div className="sidebar-stage">
              <InformationSidebar />
            </div>
            <div className="content-stage" style={{ maxWidth: "500px" }}>
              <div className="about-info">
                <div className="backlink">
                  <BiArrowBack
                    onClick={() =>
                      router.push(
                        "/seller/settings/information/customer-support"
                      )
                    }
                  />
                </div>
                <h3>Message Box</h3>
                <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    label="Full Name"
                    placeholder="enter full name"
                    inputThumbnail="/images/icons/user.svg"
                    hasShow={false}
                    errors={errors.name}
                    width="full"
                    {...register("name", { required: "Name is required" })}
                  />
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    label="Email"
                    placeholder="enter email address"
                    inputThumbnail="/images/icons/mail.svg"
                    hasShow={false}
                    errors={errors.email}
                    width="full"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  <Textarea
                    type="text"
                    name="message"
                    label="Message"
                    placeholder="enter message here"
                    errors={errors.description}
                    width="full"
                    height="165px"
                    {...register("message", {
                      required: "Message is required",
                    })}
                  />

                  <SubmitButton
                    type="submit"
                    text={isLoading ? <Loader /> : "Submit"}
                    disabled={
                      Object.keys(errors).length > 0 ||
                      !watch("name") ||
                      !watch("email") ||
                      !watch("message")
                    }
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default EditProfile;
