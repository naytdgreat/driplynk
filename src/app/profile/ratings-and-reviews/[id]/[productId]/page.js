"use client";

import Navigation from "../../../../../../components/ui/common/navigation/navigation";
import Input from "../../../../../../components/ui/forms/input";
import "../../../../../../src/styles/styles.css";
import { useState, useEffect, act, use } from "react";
import Backdrop from "../../../../../../components/ui/common/backdrop";
import ProfileSidebar from "../../../../../../components/ui/profile/sidebars/profileSidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  setActiveProfileTab,
  setActiveProfileContent,
  setActiveNav,
} from "@/redux/actions/uiActions";
import {
  selectActiveProfileTab,
  selectActiveProfileContent,
} from "@/redux/selectors/uiSelectors";
import SettingsSidebar from "../../../../../../components/ui/profile/sidebars/settingsSidebar";
import InformationSidebar from "../../../../../../components/ui/profile/sidebars/informationSidebar";
import ReviewSection from "../../../../../../components/ui/profile/contents/reviewSection";
import { permanentRedirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import OrderItemsReview from "../../../../../../components/ui/profile/contents/orderItemsReview";
import Link from "next/link";
import ProfileTabs from "../../../../../../components/ui/profile/profileTabs";
import ProductReviews from "../../../../../../components/ui/profile/contents/productReviews";
import { GoChevronRight } from "react-icons/go";
import { useTranslations } from "next-intl";

const ProductReviewsOverviewPage = ({ params }) => {
  const t = useTranslations("orderHistory");
  const { id, productId } = use(params);
  const orderId = id;
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const dispatch = useDispatch();
  const activeProfileTab = useSelector(selectActiveProfileTab);
  const activeProfileContent = useSelector(selectActiveProfileContent);
  const switchTab = (selected) => {
    dispatch(setActiveProfileTab(selected));
  };

  //Rest of your code...

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <Link href={`/`}>
            <span>{t("shop")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/profile`}>
            <span>{t("profile")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/profile/ratings-and-reviews`}>
            <span>{t("reviewsAndRatings")}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/profile/ratings-and-reviews/${orderId}`}>
            <span>{orderId}</span>
            <GoChevronRight />
          </Link>
          <Link href={`/profile/ratings-and-reviews/${orderId}/${productId}`}>
            <span>{productId}</span>
          </Link>
        </div>
      </div>
      <ProfileTabs activeTab={"profile"} />
      <div className="pro-content">
        <div className="sidebar-stage">
          {activeProfileTab === "profile" && <ProfileSidebar />}
          {activeProfileTab === "settings" && <SettingsSidebar />}
          {activeProfileTab === "information" && <InformationSidebar />}
        </div>
        <div className="content-stage">
          <ProductReviews productId={productId} orderId={orderId} />
        </div>
      </div>
    </div>
  );
};

export default ProductReviewsOverviewPage;
