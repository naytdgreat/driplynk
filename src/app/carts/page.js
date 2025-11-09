"use client";
import "../../../src/styles/styles.css";
import Navigation from "../../../components/ui/common/navigation/navigation";
import { permanentRedirect, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Backdrop from "../../../components/ui/common/backdrop";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import { useAuth } from "@/hooks/useAuth";
import { cleanAndFormat, formatToNumber } from "@/common/commonFunctions";
import Loader from "../../../components/ui/loader";
import { useTranslations } from "next-intl";

const Carts = () => {
  const t = useTranslations("carts");
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const { toasts, addToast, removeToast } = useToast();
  const [myCarts, setMyCarts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const deleteCart = async (id) => {
    try {
      setDeleting(true);
      const response = await api.delete(`/user/cart/${id}`);
      const retrievedCarts = response?.data?.data?.carts || [];
      if (response.data.data.statusCode === 200) {
        return true;
      }
    } catch (error) {
      return false;
      //show login modal
    } finally {
      setDeleting(false);
    }
  };

  const fetchCarts = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get("/user/carts");
      const retrievedCarts = response?.data?.data?.carts || [];
      if (more) {
        setMyCarts((prevCarts) => [...prevCarts, ...retrievedCarts]);
      } else {
        setMyCarts(retrievedCarts);
      }
    } catch (error) {
      //show login modal
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCarts();
  }, []);

  const [selectedId, setSelectedId] = useState(null);
  const [showAlert, setShowAlert] = useState(false);

  const toggleRemovalDisplay = (id) => {
    setShowAlert(!showAlert);
    setSelectedId(id); //set or reset selected Id
  };

  const handleDeleteCart = () => {
    if (deleteCart(selectedId)) {
      addToast(t("cartDeletedSuccess"), {
        type: "error",
        heading: t("cartDeleted"),
      });
      const newCart = myCarts.filter((prev) => prev.id !== selectedId);
      setMyCarts(newCart);
      setShowAlert(false);
    }
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span>{t("carts")}</span>
          </div>
        </div>
      </div>
      <div className="cart-list">
        {loading ? (
          <Loader />
        ) : (
          myCarts &&
          (myCarts.length > 0
            ? myCarts.map((cart) => {
                // Calculate total for this cart
                const total = cart.items
                  ? cart.items.reduce(
                      (sum, item) => sum + item.quantity * item.price,
                      0
                    )
                  : 0;

                return (
                  <div key={cart.id}>
                    <div className="top">
                      <div>
                        <h4>{cleanAndFormat(cart.name)}</h4>
                        <h4>${formatToNumber(total)}</h4>
                      </div>
                      <div>
                        <span>{t("date")}</span>
                        <span>{cart.created_at.substring(0, 10)}</span>
                      </div>
                    </div>
                    <div className="btn-group">
                      <button onClick={() => toggleRemovalDisplay(cart.id)}>
                        {t("deleteCart")}
                      </button>
                      <button onClick={() => router.push(`/carts/${cart.id}`)}>
                        {t("viewCart")}
                      </button>
                    </div>
                  </div>
                );
              })
            : "No cart added")
        )}
      </div>
      <div className={`cart-remove ${showAlert ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div className="body">
              <div>
                <img src="/images/icons/error-warning.svg" />
              </div>
              <h4>{t("deleteCart")}</h4>
              <span>{t("areYouSureDeleteCart")}</span>
            </div>
            <div className="btn-group">
              <button onClick={() => toggleRemovalDisplay(null)}>
                {t("cancel")}
              </button>
              <button onClick={handleDeleteCart}>{t("continue")}</button>
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default Carts;
