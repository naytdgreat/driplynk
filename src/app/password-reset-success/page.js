"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Filter from "../../../components/ui/products/filter";
import Product from "../../../components/ui/products/product";
import Sort from "../../../components/ui/products/sort";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import { useAuth } from "@/hooks/useAuth";
import { useParams, useRouter, useSearchParams } from "next/navigation";

export default function Home() {
  const t = useTranslations("passwordResetSuccess");
  const router = useRouter();

  return (
    <div className="log-sign-page">
      <div style={{ width: "100%" }} className="content">
        <div className="header">
          <img
            src="/images/icons/driplynk-logo.svg"
            alt="Logo"
            className="logo"
            height={45}
          />
          <div className="header-text">
            {t("haveAnAccount")}
            <button onClick={() => router.push("/login")}>{t("logIn")}</button>
          </div>
        </div>

        <div className="payment-response">
          <div className="content">
            <img
              src="/images/illustrations/reset-success.png"
              alt="payment-status"
            />
            <h4 style={{ fontSize: "24px" }}>{t("passwordReset")}</h4>
            <p style={{ maxWidth: "350px", color: "rgba(82, 88, 102, 1)" }}>
              {t("passwordResetSuccess")}
            </p>
            <button onClick={() => router.push("/login")}>
              {t("proceedToLogin")}
            </button>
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
    </div>
  );
}
