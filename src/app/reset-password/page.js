"use client";

import { useForm } from "react-hook-form";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import PasswordStrength from "../../../components/ui/forms/passwordStrength";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

const ResetPasswordPage = () => {
  const t = useTranslations("resetPassword");
  const router = useRouter();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const passwordValue = watch("password");
  useEffect(() => {}, [passwordValue]);

  const onSubmit = async (data) => {
    data.type = "password_reset";
    try {
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1//auth/password-reset",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) throw new Error("Submission failed");

      const result = await response.json();
      if (result.statusCode === 200) {
        addToast(result.message, { type: "success" });
        setTimeout(function () {
          router.push("/password-reset-success");
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {}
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
            {t("changedYourMind")}
            <button onClick={() => router.push("/login")}>{t("goBack")}</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/door-lock.svg"
              heading={t("createNewPassword")}
              subheading={t("subHeading")}
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <Input
                type="password"
                id="password"
                name="password"
                label={t("password")}
                placeholder={t("passwordPlaceholder")}
                inputThumbnail="/images/icons/lock.svg"
                hasShow={true}
                errors={errors.password}
                width="full"
                {...register("password", { required: t("passwordRequired") })}
              />
              <PasswordStrength value={passwordValue} />
              <Input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                label={t("confirmPassword")}
                placeholder={t("confirmPasswordPlaceholder")}
                inputThumbnail="/images/icons/lock.svg"
                hasShow={true}
                errors={errors.confirmPassword}
                width="full"
                {...register("confirmPassword", {
                  required: t("confirmPasswordRequired"),
                  validate: (value) =>
                    value === passwordValue || t("passwordsDoNotMatch"),
                })}
              />

              <SubmitButton
                type="submit"
                text={t("resetPassword")}
                disabled={
                  Object.keys(errors).length > 0 ||
                  !watch("password") ||
                  !watch("confirmPassword")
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
    </div>
  );
};

export default ResetPasswordPage;
