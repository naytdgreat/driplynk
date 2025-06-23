"use client";
import { useForm } from "react-hook-form";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import OTPVerification from "../../../components/ui/forms/otpVerificationInput";
import { useSearchParams } from "next/navigation";

const OtpVerificationPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const otpRef = useRef();
  const [value, setValue] = useState(null);
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const [isOtpComplete, setIsOtpComplete] = useState(false);

  useEffect(() => {
    // Periodically check if OTP is complete
    const interval = setInterval(() => {
      if (otpRef.current) {
        const complete = otpRef.current.isComplete();
        setIsOtpComplete(complete);
        if (complete) {
          setValue("otp", otpRef.current.getOtpValue());
        }
      }
    }, 100);
    return () => clearInterval(interval);
  }, [setValue]);

  const passwordValue = watch("password");
  useEffect(() => {}, [passwordValue]);

  const onSubmit = async (data) => {
    const otpValue = otpRef.current.getOtpValue();

    // Prepare submission data
    const submissionData = {
      email: searchParams.get("email"),
      user_id: searchParams.get("userId"),
      token: otpValue, // Use the actual OTP value instead of the ref
      type: "password_reset",
    };

    try {
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        }
      );
      const result = await response.json();
      if (result.statusCode === 200) {
        addToast(result.message, { type: "success" });
        setTimeout(function () {
          router.push("/");
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="log-sign-page">
      <div className="content">
        <div className="header">
          <img
            src="/images/icons/driplynk-logo.svg"
            alt="Logo"
            className="logo"
            height={45}
          />
          <div className="header-text">
            Changed your mind?
            <button onClick={() => router.push("/login")}>Go back</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/mail-check.svg"
              heading="OTP Verification"
              subheading="We have sent the code to"
              strong="nayt.dgreat@gmail.com"
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <OTPVerification ref={otpRef} />
              <input type="hidden" {...register("otp")} />
              <SubmitButton
                type="submit"
                text="Verify"
                disabled={!isOtpComplete}
              />
            </form>
          </div>
        </div>

        <div className="footer">
          <p>© 2025 DripLynk</p>
          <div>
            <img
              src="/images/icons/globe.svg"
              alt="globe"
              className="social-icon"
            />
            <span>ENG</span>
            <img
              src="/images/icons/arrow-down.svg"
              alt="arrow down"
              className="social-icon"
            />
          </div>
        </div>
      </div>
      <div className="illustration">
        <div className="overlay"></div>
        <div className="content">
          <img
            src="/images/icons/driplynk-logo-white.svg"
            alt="Signup Illustration"
          />

          <p>Shop from your favourite brands all in one place</p>
          <div className="progress">
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default OtpVerificationPage;
