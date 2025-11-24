import { setActiveProfileContent } from "@/redux/actions/uiActions";
import { permanentRedirect, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Backdrop from "../../common/backdrop";
import { IoStarOutline, IoWarning } from "react-icons/io5";
import { loginUser, logoutUser } from "@/redux/actions/authActions";
import { TbShoppingBagHeart, TbUserEdit } from "react-icons/tb";
import { GrLocation } from "react-icons/gr";
import { PiVectorThreeDuotone } from "react-icons/pi";
import { GoChevronRight } from "react-icons/go";
import { CgNotes } from "react-icons/cg";
import { AiOutlineUserSwitch } from "react-icons/ai";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { set } from "date-fns";
import { useForm } from "react-hook-form";
import Input from "../../forms/input";
import { CiLock } from "react-icons/ci";
import { useAuth } from "@/hooks/useAuth";
import { Toast, useToast } from "@/hooks/toast";
import { fi } from "date-fns/locale";
import Loader from "../../loader";
import { useTranslations } from "next-intl";

const ProfileSidebar = () => {
  const t = useTranslations("userSidebar");
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useAuth();
  const { toasts, addToast, removeToast } = useToast();

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    setShouldRedirect(true);
  };

  useEffect(() => {
    if (shouldRedirect) {
      router.push("/login");
    }
  }, [shouldRedirect, router]);

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const password = watch("password");

  const [passwordModal, setPasswordModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSwitch = async () => {
    const data = {
      password: password,
      email: user.email,
      role: "retailer",
    };

    try {
      setLoading(true);
      await dispatch(loginUser(data, { passwordAuth: true }));
      // Redirect or show success message
      addToast("Switching to Seller Profile", { type: "success" });
      setPasswordModal(false);
      ha;
      if (data)
        setTimeout(function () {
          permanentRedirect("/seller/dashboard");
        }, 1500);
    } catch (error) {
      addToast(error.message, {
        type: "error",
        heading: "Error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <aside>
        <div onClick={() => router.push("/profile/edit-profile")}>
          <div>
            <TbUserEdit />
            <span>{t("editProfile")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/saved-address")}>
          <div>
            <GrLocation />
            <span>{t("savedAddress")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/3d-avatar")}>
          <div>
            <PiVectorThreeDuotone />
            <span>{t("threeDAvatar")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/favorite-brands")}>
          <div>
            <TbShoppingBagHeart />
            <span>{t("favBrands")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/order-history")}>
          <div>
            <CgNotes />
            <span>{t("orderHistory")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div onClick={() => router.push("/profile/ratings-and-reviews")}>
          <div>
            <IoStarOutline />
            <span>{t("ratingsAndReviews")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div onClick={() => setPasswordModal(true)}>
            <AiOutlineUserSwitch />
            <span>{t("switchToSeller")}</span>
          </div>
          <GoChevronRight />
        </div>
        <div>
          <div onClick={() => setShowLogoutModal(true)}>
            <RiLogoutCircleRLine className="red" />
            <span style={{ color: "rgba(179, 38, 30, 1)" }}>{t("logOut")}</span>
          </div>
        </div>
      </aside>
      {showLogoutModal && (
        <div style={{ position: "absolute" }} className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>{t("logOut")}</h4>

                <p
                  style={{
                    color: "rgba(82, 88, 102, 1)",
                    marginBottom: "5px",
                  }}
                >
                  {t("wantToLogout")}
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setShowLogoutModal(false)}
                >
                  {t("cancel")}
                </button>
                <button
                  style={{ border: "none" }}
                  className="dcancel"
                  onClick={() => handleLogout()}
                >
                  {t("confirm")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {passwordModal && (
        <div style={{ position: "absolute" }} className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="blue">
                    <CiLock />
                  </span>
                </div>
                <h4>{t("confirmPassword")}</h4>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  label=""
                  placeholder={t("passwordPlaceholder")}
                  inputThumbnail="/images/icons/lock.svg"
                  hasShow={true}
                  errors={errors.password}
                  width="full"
                  {...register("password", {
                    required: t("passwordRequired"),
                  })}
                />
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setPasswordModal(false)}
                >
                  {t("cancel")}
                </button>

                <button
                  disabled={password ? false : true}
                  onClick={() => handleSwitch()}
                >
                  {loading ? <Loader margin="0px" /> : t("confirm")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default ProfileSidebar;
