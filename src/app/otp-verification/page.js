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
import { useTranslations } from "next-intl";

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
    return error;
  }
}

const OtpVerificationPage = () => {
  const t = useTranslations("otpVerification");
  const router = useRouter();
  const searchParams = useSearchParams();
  const tempData = useSelector(selectTempData);
  const [userId, setUserId] = useState(tempData ? tempData.user_id : null);
  const email = searchParams.has("email") ? searchParams.get("email") : null;
  const [isLoading, setIsLoading] = useState(false); // Added loading state
  const [isResending, setIsResending] = useState(false); // Added for resend loading state

  useEffect(() => {
    if (!email || !userId) {
      router.push("/login");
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
    setIsLoading(true);
    const otpValue = otpRef.current.getOtpValue();

    const submissionData = {
      email: email,
      user_id: userId,
      token: otpValue,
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
        setTimeout(() => {
          router.push("/reset-password");
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      addToast(t("anErrorOccuredWhileSending"), { type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  // Countdown timer state
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [countOver, setCountOver] = useState(false);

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

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSendOtp = async () => {
    if (!email || !userId) return;
    setIsResending(true);
    try {
      await sendOtp({ email, user_id: userId, type: "password_reset" });
      setSecondsLeft(180);
      addToast(t("otpSentAgain"), { type: "success" });
    } catch (error) {
      addToast(t("failedToResendOtp"), { type: "error" });
    } finally {
      setIsResending(false);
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
            {t("changedYouMind")}?
            <button onClick={() => router.push("/login")}>{t("goBack")}</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/door-lock.svg"
              heading={t("OTPVerification")}
              subheading={t("weHaveSentAnOTPTo")}
              strong={email}
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <OTPVerification ref={otpRef} />
              <div className="resend-code">
                {countOver ? (
                  <button
                    type="button"
                    className="link"
                    onClick={handleSendOtp}
                    disabled={isResending}
                  >
                    {isResending ? t("sendingOTP") : t("resendCode")}
                  </button>
                ) : (
                  <>
                    {t("sendCodeAgainIn")}{" "}
                    <span>{formatTime(secondsLeft)}</span>
                  </>
                )}
              </div>
              <input type="hidden" {...register("otp")} />
              <SubmitButton
                type="submit"
                text={isLoading ? <Loader /> : t("verifyOTP")}
                loading={isLoading}
                disabled={!isOtpComplete || isLoading}
              />
            </form>
          </div>
        </div>

        <div className="footer">
          <p>© 2025 DripLynk</p>
          {/* <div>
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
          </div> */}
        </div>
      </div>
      <div className="illustration">
        <div className="overlay"></div>
        <div className="content">
          <img
            src="/images/icons/driplynk-logo-white.svg"
            alt="Signup Illustration"
          />

          <p>{t("shopFromFavoriteBrands")}</p>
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
