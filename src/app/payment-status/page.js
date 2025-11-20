"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Filter from "../../../components/ui/products/filter";
import Product from "../../../components/ui/products/product";
import Sort from "../../../components/ui/products/sort";
import "../../../src/styles/styles.css";
import { useAuth } from "@/hooks/useAuth";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Loader from "../../../components/ui/loader";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("paymentStatus");

  async function getProducts(params = {}) {
    try {
      const queryString = Object.keys(params)
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
        )
        .join("&");
      const response = await fetch(
        "https://driplynkapi.coderigi.co/v1" +
          `/product${queryString ? `?${queryString}` : ""}`
      );

      if (!response.ok) {
        throw new Error(t("failedToFetchProducts"));
      }
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  const status = searchParams.get("status");
  useEffect(() => {
    if (!isAuthenticated || !status) {
      router.push("/");
      return;
    }
  });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const ref = useRef(null);
  const [pagination, setPagination] = useState();
  const [filterParams, setFilterParams] = useState({ page: 1, limit: 6 });
  const [params, setParams] = useState({
    page: 1,
    per_page: 4,
    limit: 6,
    sort: "created_at",
    order: "DESC",
  });

  const fetchProducts = async (more = false) => {
    try {
      setLoading(true);
      const data = await getProducts(params);
      const retrievedProducts = data?.data?.products || [];

      if (more) {
        setProducts((prevProducts) => [...prevProducts, ...retrievedProducts]);
      } else {
        setProducts(retrievedProducts);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [params]);

  return (
    <div className="homepage">
      <Navigation />
      <div className="payment-response">
        {status === "paid" && (
          <div className="content">
            <img src="/images/illustrations/paid.png" alt="payment-status" />
            <h4>{t("paymentSuccessful")}</h4>
            <p>{t("yourOrderIsBeingProcessesed")}</p>
          </div>
        )}
        {status === "cancelled" && (
          <div className="content">
            <img
              src="/images/illustrations/payment-cancel.png"
              alt="payment-status"
            />
            <h4>{t("paymentCancelled")}</h4>
            <p>{t("youCancelledThisPayment")}</p>
          </div>
        )}
      </div>
      <div
        style={{
          justifyContent: "center",
          marginBottom: "20px",
          paddingBottom: "10px",
          borderBottom: "1px solid #eeeeee",
        }}
        className="tab-header"
      >
        <h4>{t("moreProducts")}</h4>
      </div>
      <div className="main">
        <div className="content">
          {loading && <Loader />}
          {error && <div>{error} </div>}
          {!loading && !error && (
            <div className={`product-list`}>
              {products.length > 0 ? (
                products.map((product) => (
                  <Product key={product.id} product={product} />
                ))
              ) : (
                <div>{t("noProductsToDisplay")}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
