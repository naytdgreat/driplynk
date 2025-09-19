"use client";
import "../../../src/styles/styles.css";
import Navigation from "../../../components/ui/common/navigation/navigation";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Backdrop from "../../../components/ui/common/backdrop";
import { Toast, useToast } from "@/hooks/toast";
import api from "@/api/api";
import { useAuth } from "@/hooks/useAuth";
import { cleanAndFormat, formatToNumber } from "@/common/commonFunctions";
import Loader from "../../../components/ui/loader";

const Carts = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated, router]);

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
      console.error("Failed to fetch protected data:", error);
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
      console.error("Failed to fetch protected data:", error);
      //show login modal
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
      addToast(`Cart has been deleted successfully`, {
        type: "error",
        heading: "Cart Deleted",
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
            <span>Carts</span>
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
                        <span>Date</span>
                        <span>{cart.created_at.substring(0, 10)}</span>
                      </div>
                    </div>
                    <div className="btn-group">
                      <button onClick={() => toggleRemovalDisplay(cart.id)}>
                        Delete cart
                      </button>
                      <button onClick={() => router.push(`/carts/${cart.id}`)}>
                        View cart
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
              <h4>Delete Cart</h4>
              <span>Are you sure you to permanently delete this cart</span>
            </div>
            <div className="btn-group">
              <button onClick={() => toggleRemovalDisplay(null)}>Cancel</button>
              <button onClick={handleDeleteCart}>Continue</button>
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default Carts;
