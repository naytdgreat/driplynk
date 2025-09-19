"use client";
import { useForm } from "react-hook-form";
import CheckboxWithLabel from "../../../components/ui/forms/checkboxWithLabel";
import DividerWithText from "../../../components/ui/forms/dividerWithText";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";
import { useRouter, useSearchParams } from "next/navigation";
import RadioWithLabel from "../../../components/ui/forms/radioWithLabel";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/actions/authActions";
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
import { useEffect } from "react";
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

const LoginPage = () => {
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
      router.push("/"); //if loggedin redirect to home page
    }
  }, [isAuthenticated, router]);

  const onSubmit = async (data) => {
    console.log("Form Data Submitted: ", data);
    try {
      await dispatch(loginUser(data));
      // Redirect or show success message
      addToast("Login successful!", { type: "success" });
      if (data)
        setTimeout(function () {
          if (prev_page) {
            router.push("/");
          } else {
            if (data.role === "retailer") {
              router.push("/seller/dashboard");
            } else {
              router.push("/");
            }
          }
        }, 2000);
    } catch (error) {
      //console.log(error);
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
            Don't Have an account?{" "}
            <button onClick={() => router.push("/signup")}>Sign Up</button>
          </div>
        </div>
        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/user-log.svg"
              heading="Login to your account"
              subheading="Enter your details to login."
            />
            <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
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
              <Input
                type="password"
                id="password"
                name="password"
                label="Password"
                placeholder="enter password"
                inputThumbnail="/images/icons/lock.svg"
                hasShow={true}
                errors={errors.password}
                width="full"
                {...register("password", { required: "Password is required" })}
              />

              <div className="loggedin-forget">
                <CheckboxWithLabel
                  name="loggedIn"
                  label="Keep me logged in"
                  {...register("loggedIn", {})}
                  errors={errors.agree}
                />
                <span onClick={() => router.push("/forget-password")}>
                  Forget Password?
                </span>
              </div>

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
              </div>

              <SubmitButton
                type="submit"
                text={loading ? <Loader /> : "Log In"}
                disabled={
                  Object.keys(errors).length > 0 ||
                  !watch("email") ||
                  !watch("password")
                }
              />

              <DividerWithText text="OR" />

              <div className="social-signups">
                <button type="button">
                  <img src="/images/icons/apple-logo.svg" />
                </button>
                <button type="button">
                  <img src="/images/icons/google-logo.svg" />
                </button>
                <button type="button">
                  <img src="/images/icons/facebook-logo.svg" />
                </button>
              </div>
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

export default LoginPage;
