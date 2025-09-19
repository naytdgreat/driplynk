"use client";
import api from "@/api/api";
import { useEffect, useState } from "react";
import { Toast, useToast } from "@/hooks/toast";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Backdrop from "../common/backdrop";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import InputTwo from "../forms/inputTwo";
import Wishlist from "@/app/wishlist/page";
import Link from "next/link";
import {
  cleanAndFormat,
  formatToNumber,
  trimString,
} from "@/common/commonFunctions";
import Loader from "../loader";

const Product = ({ onWishlist, product, onWishlistChange }) => {
  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });
  const { isAuthenticated, user } = useAuth();
  const { toasts, addToast, removeToast } = useToast();
  const pathname = usePathname(); // e.g., "/products"
  const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const variants =
    product.product_variants.filter((variant) => variant.status === "live") ||
    [];

  const [selectedVariant, setSelectedVariant] = useState(
    variants ? variants[0] : null
  );

  // Helper function - pure and reusable
  const getSortedSizes = (availableSizes) => {
    if (!availableSizes) return [];
    return Object.entries(availableSizes)
      .map(([id, value]) => ({ id, value }))
      .sort((a, b) => a.id.localeCompare(b.id));
  };

  // Initialize state
  const [sizes, setSizes] = useState(() =>
    getSortedSizes(variants[0]?.available_sizes)
  );

  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const handleSelectedSize = (selection) => {
    setSelectedSize(selection);
  };

  const router = useRouter();

  const [added, setAdded] = useState(false);

  const [liked, setLiked] = useState(onWishlist);

  useEffect(() => {
    // Only update if we're not in the middle of a user action
    if (!loading) {
      setLiked(onWishlist);
    }
  }, [onWishlist, loading]);
  console.log(onWishlist);

  const getMainImage = () => {
    const variantWithImage = product.product_variants.find(
      (variant) => variant.images && variant.images.main_image
      // variant.images && variant.images.main_image && variant.status === "live"
    );
    return variantWithImage && variantWithImage.images.main_image
      ? variantWithImage.images.main_image
      : "/images/illustrations/default-product.png";
  };

  const [displayCarts, setDisplayCarts] = useState(false);
  const toggleDisplayCarts = () => {
    setDisplayCarts(!displayCarts);
  };

  const addItemToCart = async (data) => {
    try {
      const response = await api.put("/user/cart", data);
      if (response.data.statusCode === 200) {
        setDisplayCarts(false);
        setAdded(added ? false : true);
        addToast("Item Added To Cart", { type: "success" });
      }
    } catch (error) {
      //show login modal
      addToast(error.response.data.errors.error, {
        type: "error",
        heading: "Failed",
      });
    }
  };

  // In product.js, modify the addToWishlist function:
  // In product.js, modify the addToWishlist function:
  const addToWishlist = async () => {
    try {
      setLoading(true);
      if (liked) {
        const response = await api.delete(`/user/wishlist/${product.id}`);
        if (response.data.statusCode === 200) {
          setLiked(false);
          addToast("Item Removed From Wishlist", { type: "error" });
          if (onWishlistChange) {
            await onWishlistChange(); // Wait for the refresh to complete
          }
        }
      } else {
        const response = await api.put("/user/wishlist", { id: product.id });
        if (response.data.statusCode === 201) {
          setLiked(true);
          addToast("Item Added To Wishlist", { type: "success" });
          if (onWishlistChange) {
            await onWishlistChange();
          }
        }
      }
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || error.message || "Unknown error";
      if (errorMsg.includes("already in wishlist")) {
        setLiked(true); // Force set to liked if API says it's already there
        if (onWishlistChange) {
          await onWishlistChange(); // Refresh to sync with server
        }
      } else {
        addToast(errorMsg, { type: "error", heading: "Failed" });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      setDisplayLoginModal(true);
    } else {
      addToWishlist();
    }
  };

  const [carts, setCarts] = useState([]);
  const [cartsLoading, setCartsLoading] = useState(false);
  const fetchCarts = async () => {
    try {
      setCartsLoading(true);
      const response = await api.get("/user/carts");
      const retrievedCarts = response?.data?.data?.carts || [];
      setCarts(retrievedCarts);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      //show login modal
    } finally {
      setCartsLoading(false);
    }
  };

  const [displayLoginModal, setDisplayLoginModal] = useState(false);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      setDisplayLoginModal(true);
    } else {
      fetchCarts();
      setDisplayCarts(true);
    }
  };

  const addToCart = (cart_id) => {
    const data = {
      cart_id: cart_id,
      variant_id: selectedVariant.variant_id,
      size: selectedSize.value,
      quantity: 1,
    };
    addItemToCart(data);
  };

  const [displayCreateCart, setDisplayCreateCart] = useState(false);
  const toggleCreateCart = () => {
    setDisplayCarts(false);
    setDisplayCreateCart(!displayCreateCart);
  };

  const [creating, setCreating] = useState(false);

  const createCart = async () => {
    const data = { name: getValues("name") };
    try {
      setCreating(true);
      const response = await api.post("/user/cart", data);
      if (response.data.statusCode === 201) {
        setDisplayCreateCart(false);
        fetchCarts();
        setDisplayCarts(true);
        addToast("Cart Created", { type: "success" });
      }
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      //show login modal
      addToast("Unable to add to cart", {
        type: "error",
        heading: "Failed",
      });
    } finally {
      setCreating(false);
    }
  };

  const handleCreateCart = () => {
    createCart();
  };

  const getAvailabilityInfo = (availabilityKey) => {
    const options = {
      just_in: { name: "Just In", color: "rgba(34, 129, 58, 1)" },
      restocked: { name: "Restocked", color: "rgba(34, 129, 58, 1)" },
      limited_stock: { name: "Limited Stock", color: "rgba(179, 38, 30, 1)" },
      out_of_stock: { name: "Out of Stock", color: "rgba(179, 38, 30, 1)" },
    };
    return (
      options[availabilityKey] || {
        name: "Available",
        color: "rgba(34, 129, 58, 1)",
      }
    );
  };

  const availability = getAvailabilityInfo(product.availability);
  //console.log(availability.color);

  return (
    <>
      <div className="product">
        <div className="illustration">
          <img src={getMainImage()} alt="product-image" />
          <div className="top-info">
            <span style={{ color: availability.color }} className="type">
              {availability.name}
            </span>
            <span onClick={handleAddToWishlist} className="like">
              <img
                src={
                  liked
                    ? "/images/icons/heart-fill.svg"
                    : "/images/icons/heart-line.svg"
                }
                alt={liked ? "Remove from wishlist" : "Add to wishlist"}
              />
            </span>
          </div>
        </div>
        <div className="details">
          <Link href={`/brands/${product.brand_id}`}>{product.brand}</Link>
          <div>
            <div>
              <h4 onClick={() => router.push(`/products/${product.slug}`)}>
                {trimString(product.name, 60)}
              </h4>
              <span className="price">
                $
                {formatToNumber(
                  product.price - (product.discount / 100) * product.price
                )}
              </span>
              <span className="old-price">
                ${formatToNumber(product.price)}
              </span>
            </div>
            <span
              onClick={handleAddToCart}
              className={`to-cart ${added ? "liked" : ""}`}
            >
              <img
                src={
                  added
                    ? `/images/icons/shopping-cart-remove.svg`
                    : `/images/icons/shopping-cart-add.svg`
                }
                alt="add to cart"
              />
            </span>
          </div>
        </div>
      </div>
      <div className={`cart-remove ${displayCarts ? "show" : ""}`}>
        <Backdrop />
        <div style={{ left: "0px" }} className="action-container">
          <div className="action-modal">
            <header>
              <h4>Select Cart</h4>
              <span onClick={() => setDisplayCarts(!displayCarts)}>
                <img src="/images/icons/close.svg" />
              </span>
            </header>
            <div className="body">
              <h4 style={{ textAlign: "left" }}>Select Cart</h4>
              <div className="addresses full">
                <p style={{ textAlign: "left", marginBottom: "20px" }}>
                  Select which cart to add items to
                </p>
                <div className="address-group">
                  {cartsLoading ? (
                    <Loader />
                  ) : carts.length > 0 ? (
                    carts.map((cart) => (
                      <div key={cart.id}>
                        <img src="/images/icons/shopping-cart.svg" />
                        <div>
                          <h4
                            onClick={() => addToCart(cart.id)}
                            style={{ marginBottom: "0px", cursor: "pointer" }}
                          >
                            {cleanAndFormat(cart.name)}
                          </h4>
                        </div>
                        {/* <input
                            type="radio"
                            name="cart"
                            value={cart.id}
                            checked={activeCart === cart.id} // Check based on selectedAddressId
                            onChange={() => handleDefaultCart(cart.id)}
                          /> */}
                      </div>
                    ))
                  ) : (
                    "No Cart added"
                  )}
                </div>
                <hr />
                <button onClick={toggleCreateCart}>
                  <img src="/images/icons/add.svg" />
                  Add New Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`cart-remove ${displayLoginModal ? "show" : ""}`}>
        <Backdrop />
        <div style={{ left: "0px" }} className="action-container">
          <div className="action-modal">
            <header>
              <h4> Not Logged In</h4>
              <span onClick={() => setDisplayLoginModal(!displayLoginModal)}>
                <img src="/images/icons/close.svg" />
              </span>
            </header>
            <div style={{ borderBottom: "none" }} className="body">
              <p style={{ textAlign: "left" }}>
                Click to login or create a new account
              </p>
            </div>
            <div className="btn-group">
              <button
                onClick={() => router.push(`/signup?prev_page=${currentPath} `)}
              >
                Signup
              </button>
              <button
                onClick={() => router.push(`/login?prev_page=${currentPath} `)}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className={`cart-remove ${displayCreateCart ? "show" : ""}`}>
        <Backdrop />
        <div style={{ left: "0px" }} className="action-container">
          <div className="action-modal">
            <header>
              <h4> Create New Cart</h4>
              <span onClick={() => setDisplayCreateCart(false)}>
                <img src="/images/icons/close.svg" />
              </span>
            </header>
            <div style={{ borderBottom: "none" }} className="body">
              <form onSubmit={handleSubmit(() => {})}>
                <p style={{ textAlign: "left" }}>Cart name</p>
                <InputTwo
                  placeholder="enter cart name"
                  {...register("name", { required: "this field is required" })}
                />
              </form>
            </div>
            <div className="btn-group">
              <button onClick={() => setDisplayCreateCart(false)}>
                Cancel
              </button>
              <button
                onClick={handleCreateCart}
                disabled={Object.keys(errors).length > 0 || !watch("name")}
              >
                {creating ? <Loader /> : "Create Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default Product;
