import CheckboxWithLabel from "../../../components/ui/forms/checkboxWithLabel";
import DividerWithText from "../../../components/ui/forms/dividerWithText";
import Input from "../../../components/ui/forms/input";
import SubmitButton from "../../../components/ui/forms/submitButton";
import "../../../public/styles/styles.css";
import "../../../public/styles/login.css";
import FormsHeader from "../../../components/ui/forms/formsHeader";

const LoginPage = () => {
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
            Don't have an account? <button>Sign Up</button>
          </div>
        </div>

        <div className="forms-container">
          <div>
            <FormsHeader
              iconUrl="/images/icons/user-add.svg"
              heading="Login to your account"
              subheading="Enter your details to login."
            />
            <form className="signup-form">
              <Input
                type="email"
                id="email"
                name="email"
                label="Email"
                placeholder="enter email address"
                inputThumbnail="/images/icons/mail.svg"
                hasShow={false}
                response=""
                width="full"
              />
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

              <CheckboxWithLabel name="agree" label="Keep me logged in" />

              <SubmitButton type="submit" text="Log in" disabled={true} />

              <DividerWithText text="OR" />

              <div className="social-signups">
                <button type="button">
                  <img src="/images/icons/apple-logo.svg" />
                </button>
                <button type="button">
                  <img src="/images/icons/google-logo.svg" />
                </button>
                <button type="button">
                  <img src="/images/icons/facebook-logo.png" />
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
    </div>
  );
};

export default LoginPage;
