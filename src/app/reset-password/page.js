import CheckboxWithLabel from "../../../components/ui/forms/checkboxWithLabel";
import DividerWithText from "../../../components/ui/forms/dividerWithText";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../public/styles/styles.css";
import "../../../public/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";

//import logo from "../../public/assets/images/icons/facebook-logo.png";

const resetPassword = () => {
  return (
    <div className="log-sign-page">
      ,
      <div className="content">
        <div className="header">
          <img
            src="/images/icons/driplynk-logo.svg"
            alt="Logo"
            className="logo"
            height={45}
          />
          <div className="header-text">
            Changed your mind? <button>Go back</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/door-lock.svg"
              heading="Create New Password"
              subheading="Your password has been reset, create a new password to log in to your account."
            />
            <form className="signup-form">
              <Input
                type="password"
                id="password"
                name="password"
                label="Password"
                placeholder="enter password"
                inputThumbnail="/images/icons/lock.svg"
                hasShow={true}
                response=""
                width="full"
              />
              <Input
                type="password"
                id="password"
                name="password"
                label="Confirm Password"
                placeholder="re-enter password"
                inputThumbnail="/images/icons/lock.svg"
                hasShow={true}
                response=""
                width="full"
              />

              <SubmitButton type="submit" text="Log in" disabled={true} />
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
    </div>
  );
};

export default resetPassword;
