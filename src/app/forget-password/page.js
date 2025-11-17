"use client";
import { useForm } from "react-hook-form";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { useEffect, useState } from "react"; // Added useState
import { useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import { useDispatch, useSelector } from "react-redux";
import { setTempData } from "@/redux/actions/uiActions";
import axios from "axios"; // Added axios import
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

const ForgetPasswordPage = () => {
  const t = useTranslations("forgetPassword");
  const dispatch = useDispatch();
  const router = useRouter();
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

  const passwordValue = watch("password");
  useEffect(() => {}, [passwordValue]);

  const onSubmit = async (data) => {
    setIsLoading(true); // Set loading when submission starts
    data.type = "password_reset";
    try {
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/send-otp",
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
        dispatch(setTempData({ user_id: result.data.user_id }));
        addToast(result.message, { type: "success" });
        setTimeout(function () {
          router.push(`/otp-verification?email=${data.email}`);
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      addToast(t("anErrorOccuredWhileSending"), { type: "error" });
    } finally {
      setIsLoading(false); // Reset loading when done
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
            {t("changeYourMind")}
            <button onClick={() => router.push("/login")}>
              {t("backToLogin")}
            </button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/door-lock.svg"
              heading={t("forgetPassword")}
              subheading={t("enterEmailToSendResetLink")}
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <Input
                type="email"
                id="email"
                name="email"
                label={t("email")}
                placeholder={t("emailPlaceholder")}
                inputThumbnail="/images/icons/mail.svg"
                hasShow={false}
                errors={errors.email}
                width="full"
                {...register("email", {
                  required: t("emailRequired"),
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: t("invalidEmail"),
                  },
                })}
              />

              <SubmitButton
                type="submit"
                text={isLoading ? <Loader /> : t("sendCode")}
                loading={isLoading} // Pass loading state
                disabled={
                  isLoading || // Disable while loading
                  Object.keys(errors).length > 0 ||
                  !watch("email")
                }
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

export default ForgetPasswordPage;
