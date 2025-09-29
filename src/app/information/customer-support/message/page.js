"use client";

import Navigation from "../../../../../components/ui/common/navigation/navigation";

import "../../../../../src/styles/styles.css";
import { useState, useEffect, act } from "react";
import { useDispatch, useSelector } from "react-redux";
import InformationSidebar from "../../../../../components/ui/profile/sidebars/informationSidebar";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import ProfileTabs from "../../../../../components/ui/profile/profileTabs";
import { BiArrowBack } from "react-icons/bi";
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import SubmitButton from "../../../../../components/ui/forms/submitButton";
import Textarea from "../../../../../components/ui/forms/textarea";
import Input from "../../../../../components/ui/forms/input";
import Loader from "../../../../../components/ui/loader";
import { GoChevronRight } from "react-icons/go";

const EditProfile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const dispatch = useDispatch();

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
      addToast(error, { type: "error" });
    } finally {
      setIsLoading(false); // Set loading to false when submission completes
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
          <Link href={`/information`}>
            <span>Information</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information/customer-support`}>
            <span>Customer Support</span>
            <GoChevronRight />
          </Link>
          <Link href={`/information/customer-support/message`}>
            <span>Message</span>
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
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default EditProfile;
