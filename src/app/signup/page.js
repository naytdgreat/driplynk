"use client";
import { useForm } from "react-hook-form";
import CheckboxWithLabel from "../../../components/ui/forms/checkboxWithLabel";
import DividerWithText from "../../../components/ui/forms/dividerWithText";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import PasswordStrength from "../../../components/ui/forms/passwordStrength";
import { useEffect, useState } from "react"; // Added useState import
import { permanentRedirect, useRouter } from "next/navigation";
import { Toast, useToast } from "@/hooks/toast";
import { setTempData } from "@/redux/actions/uiActions";
import { useDispatch } from "react-redux";
import RadioWithLabel from "../../../components/ui/forms/radioWithLabel";
import Loader from "../../../components/ui/loader";
import useGoogleSignIn from "@/hooks/useGoogleSignIn";
import { loginGoogleUser, loginUser } from "@/redux/actions/authActions";
import { useTranslations } from "next-intl";

const SignupPage = () => {
  const t = useTranslations("loginPage");
  const dispatch = useDispatch();
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false); // Added loading state

  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      role: "user", // Set default value here
    },
  });

  const passwordValue = watch("password");
  useEffect(() => {}, [passwordValue]);

  const onSubmit = async (data) => {
    setIsLoading(true); // Set loading to true when submission starts
    try {
      delete data.agree;
      delete data.confirmPassword;

      data.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone; // get timezone
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();
      if (result.statusCode === 201) {
        dispatch(setTempData({ user_id: result.data.user_id }));
        addToast("Registration successful!", { type: "success" });
        setTimeout(function () {
          router.push(`/verify-email?email=${data.email}`);
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      addToast(error, { type: "error" });
    } finally {
      setIsLoading(false); // Set loading to false when submission completes
    }
  };

  const [googleLoading, setGoogleLoading] = useState(false);
  // Use the Google Sign-In hook
  const handleGoogleSuccess = async (idToken) => {
    setGoogleLoading(true);
    try {
      const data = {
        role: getValues("role"),
        provider: "google",
        id_token: idToken, // Use the token from Google
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1/auth/social-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );
      const result = await response.json();
      console.log(result.data);

      if (result.statusCode === 201 || result.statusCode === 200) {
        await dispatch(loginGoogleUser(result));

        addToast(result.message, { type: "success" });
        setTimeout(function () {
          data.role === "user"
            ? permanentRedirect(`/`)
            : permanentRedirect(`/seller`);
        }, 2000);
      } else {
        addToast(result.message, { type: "error" });
      }
    } catch (error) {
      addToast(error.message || "Google sign-in failed", { type: "error" });
    } finally {
      setGoogleLoading(false);
    }
  };
  const { googleSignInButton } = useGoogleSignIn(
    handleGoogleSuccess,
    undefined, // onError callback (optional)
    "signup_with" // This will show "Sign up with Google"
  );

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
            {t("haveAccount")}
            <button onClick={() => router.push("/login")}>{t("logIn")}</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/user-add.svg"
              heading={t("createAccount")}
              subheading={t("enterSignupDetails")}
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
              <Input
                type="text"
                id="name"
                name="name"
                label={t("fullName")}
                placeholder={t("fullNamePlaceholder")}
                inputThumbnail="/images/icons/user.svg"
                hasShow={false}
                errors={errors.name}
                width="full"
                {...register("name", { required: t("fullNameRequired") })}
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
                  required: t("emailRequired"),
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: t("invalidEmail"),
                  },
                })}
              />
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
                  required: {
                    value: true,
                    message: t("confirmPasswordRequired"),
                  },
                  validate: (value) =>
                    value === passwordValue || t("passwordsDoNotMatch"),
                })}
              />
              <div className="radios">
                <RadioWithLabel
                  name="role"
                  value="user"
                  checked={watch("role") === "user"}
                  label={t("customerAccount")}
                  {...register("role", {})}
                  errors={errors.role}
                />
                <RadioWithLabel
                  name="role"
                  value="retailer"
                  checked={watch("role") === "retailer"}
                  label={t("sellerAccount")}
                  {...register("role", {})}
                  errors={errors.role}
                />
              </div>

              <CheckboxWithLabel
                name="agree"
                label={t("agreeToTerms")}
                link={{ link: "", linkText: t("termsAndConditions") }}
                {...register("agree", {
                  required: t("termsAndConditions"),
                })}
                errors={errors.agree}
              />
              <SubmitButton
                type="submit"
                text={isLoading ? <Loader /> : t("createAccount")}
                loading={isLoading} // Pass loading state to the button
                disabled={
                  isLoading || // Disable while loading
                  Object.keys(errors).length > 0 ||
                  !watch("name") ||
                  !watch("email") ||
                  !watch("password") ||
                  !watch("confirmPassword") ||
                  !watch("agree")
                }
              />
              <DividerWithText text="OR" />
              <div className="social-signups">
                {/* <button type="button">
                  <img src="/images/icons/apple-logo.svg" />
                </button> */}
                {/* <button onClick={() => signupWithGoogle()} type="button">
                  {googleLoading ? (
                    <Loader margin="0px" />
                  ) : (
                    <img src="/images/icons/google-logo.svg" />
                  )}
                </button> */}
                {/* <button type="button">
                  <img src="/images/icons/facebook-logo.svg" />
                </button> */}
                {googleLoading ? (
                  <Loader margin="0px" />
                ) : (
                  <div
                    ref={googleSignInButton}
                    className="google-signin-container"
                    style={{ width: "100%" }}
                  ></div>
                )}
              </div>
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
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SignupPage;
