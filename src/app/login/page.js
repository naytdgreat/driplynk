"use client";
import { useForm } from "react-hook-form";
import CheckboxWithLabel from "../../../components/ui/forms/checkboxWithLabel";
import DividerWithText from "../../../components/ui/forms/dividerWithText";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { permanentRedirect, useRouter, useSearchParams } from "next/navigation";
import RadioWithLabel from "../../../components/ui/forms/radioWithLabel";
import { useDispatch, useSelector } from "react-redux";
import { loginGoogleUser, loginUser } from "../../redux/actions/authActions";
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from "../../redux/selectors/authSelectors";
import { Toast, useToast } from "@/hooks/toast";
import { useAuth } from "@/hooks/useAuth";
import { setTempData } from "@/redux/actions/uiActions";
import api from "@/api/api";
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../../../components/ui/loader";
import useGoogleSignIn from "@/hooks/useGoogleSignIn";
import Link from "next/link";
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

const LoginPage = () => {
  const t = useTranslations("loginPage");
  const searchParams = useSearchParams();
  const prev_page = searchParams.has("prev_page")
    ? searchParams.get("prev_page")
    : null;
  const router = useRouter();
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
    defaultValues: {
      role: "user", // Set default value here
    },
  });

  const dispatch = useDispatch();

  const user = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  // Move the redirect logic to useEffect
  useEffect(() => {
    if (isAuthenticated) {
      permanentRedirect("/"); //if loggedin redirect to home page
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (data) => {
    try {
      await dispatch(loginUser(data));
      data.role = "user";
      // Redirect or show success message
      addToast("Login successful!", { type: "success" });
      if (data)
        setTimeout(function () {
          if (prev_page) {
            permanentRedirect(`/${prev_page}s`);
          } else {
            permanentRedirect("/");
          }
        }, 2000);
    } catch (error) {
      addToast(error.message, {
        type: "error",
        heading: "Error",
      });

      //if user is registered but not verified
      //redirect to verify email page
      // const sendOtpResponse = await sendOtp({
      //   email: data.email,
      //   type: "email_verification",
      // });

      // if (sendOtpResponse.statusCode === 200) {
      //   dispatch(setTempData({ user_id: sendOtpResponse.data.user_id }));
      //   router.push(
      //     `/verify-email/?email=${data.email}${
      //       prev_page ? "&" + prev_page : ""
      //     }`
      //   );
      // }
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

      if (result.statusCode === 201 || result.statusCode === 200) {
        await dispatch(loginGoogleUser(result));

        addToast(result.message, { type: "success" });
        setTimeout(function () {
          permanentRedirect(`/`);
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
    "sign_in_with" // This will show "Sign in with Google"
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
            {t("noAccount")}{" "}
            <button onClick={() => router.push("/signup")}>
              {t("signup")}
            </button>
          </div>
        </div>
        <div className="contin">
          <Link href="/seller-login">{t("continueAsSeller")}</Link>
        </div>
        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/user-log.svg"
              heading={t("loginToYourAccount")}
              subheading={t("enterYourDetails")}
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

              <div className="loggedin-forget">
                <CheckboxWithLabel
                  name="loggedIn"
                  label={t("keepMeLoggedIn")}
                  {...register("loggedIn", {})}
                  errors={errors.agree}
                />
                <span onClick={() => router.push("/forget-password")}>
                  {t("forgotPassword")}
                </span>
              </div>

              {/* 
              <div className="radios">
                <RadioWithLabel
                  name="role"
                  value="user"
                  checked={watch("role") === "user"}
                  label="Customer Profile"
                  {...register("role", {})}
                  errors={errors.role}
                />
                <RadioWithLabel
                  name="role"
                  value="retailer"
                  checked={watch("role") === "retailer"}
                  label="Seller Profile"
                  {...register("role", {})}
                  errors={errors.role}
                />
              </div> */}

              <SubmitButton
                type="submit"
                text={loading ? <Loader margin="0px" /> : t("login")}
                disabled={
                  Object.keys(errors).length > 0 ||
                  !watch("email") ||
                  !watch("password")
                }
              />

              <DividerWithText text="OR" />

              <div className="social-signups">
                {/* <button type="button">
                  <img src="/images/icons/apple-logo.svg" />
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
                {/* <button type="button">
                  <img src="/images/icons/facebook-logo.svg" />
                </button> */}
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
            <span></span>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default LoginPage;
