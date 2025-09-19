"use client";
import { useForm } from "react-hook-form";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import OTPVerification from "../../../components/ui/forms/otpVerificationInput";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { useSelector } from "react-redux";
import { selectTempData } from "@/redux/selectors/uiSelectors";
import Loader from "../../../components/ui/loader";

async function sendOtp(data) {
  try {
    const response = await axios.post(
      "https://driplynkapi.coderigi.co/v1" + "/auth/send-otp",
      JSON.stringify(data),
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error sending OTP:", error);
    return error;
  }
}

const OtpVerificationPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tempData = useSelector(selectTempData);
  const [userId, setUserId] = useState(tempData ? tempData.user_id : null);
  console.log(userId);
  const email = searchParams.has("email") ? searchParams.get("email") : null;
  console.log(email);
  const [isLoading, setIsLoading] = useState(false); // Added loading state

  useEffect(() => {
    if (!email || !userId) {
      router.push("/login"); //if email is not set and userId is not null, return back to login page
    }
  }, [email, userId, router]);

  const otpRef = useRef();
  const [value, setValue] = useState(null);
  const { toasts, addToast, removeToast } = useToast();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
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
    setIsLoading(true); // Set loading to true when submission starts
    const otpValue = otpRef.current.getOtpValue();

    // Prepare submission data
    const submissionData = {
      email: email,
      user_id: userId,
      token: otpValue, // Use the actual OTP value instead of the ref
      type: "email_verification",
    };

    try {
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/verify-email",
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
          router.push("/login");
        }, 1500);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      console.error("Error:", error);
      addToast("An error occurred during verification", { type: "error" });
    } finally {
      setIsLoading(false); // Set loading to false when submission completes
    }
  };

  // Countdown timer state
  const [secondsLeft, setSecondsLeft] = useState(180); // 3 minutes = 180 seconds
  const [countOver, setCountOver] = useState(false);

  // Countdown effect
  useEffect(() => {
    if (secondsLeft <= 0) {
      setCountOver(true);
      return;
    }
    setCountOver(false);
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  // Format seconds to MM:SS
  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  // Handle resend OTP
  const handleSendOtp = async () => {
    if (!email || !userId) return;
    setIsLoading(true); // Optional: Set loading for resend if you want
    try {
      await sendOtp({ email, user_id: userId, type: "email_verification" });
      setSecondsLeft(180); // Reset timer
      addToast("OTP sent again!", { type: "success" });
    } catch (error) {
      addToast("Failed to resend OTP", { type: "error" });
    } finally {
      setIsLoading(false);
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
              heading="Email Verification"
              subheading="We have sent the code to"
              strong={email}
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <OTPVerification ref={otpRef} />
              <div className="resend-code">
                {countOver ? (
                  <span className="link" onClick={handleSendOtp}>
                    Resend Code
                  </span>
                ) : (
                  <>
                    Send code again in <span>{formatTime(secondsLeft)}</span>
                  </>
                )}
              </div>
              <input type="hidden" {...register("otp")} />
              <SubmitButton
                type="submit"
                text={isLoading ? <Loader /> : "Verify"}
                loading={isLoading} // Pass loading state to the button
                disabled={!isOtpComplete || isLoading} // Disable while loading or OTP incomplete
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
            <span></span>
            <span className="active"></span>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default OtpVerificationPage;
