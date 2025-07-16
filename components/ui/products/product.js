"use client";
import api from "@/api/api";
import { useState } from "react";
import { Toast, useToast } from "@/hooks/toast";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Backdrop from "../common/backdrop";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import InputTwo from "../forms/inputTwo";

const Product = ({ product }) => {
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

  const [selectedSize, setSelectedSize] = useState(sizes[0].value);
  const handleSelectedSize = (selection) => {
    setSelectedSize(selection);
  };

  const router = useRouter();
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  const getMainImage = () => {
    const variantWithImage = product.product_variants.find(
      (variant) =>
        variant.images && variant.images.main_image && variant.status === "live"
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
      console.error("Failed to fetch protected data:", error);
      //show login modal
      addToast("Unable to add to cart", {
        type: "error",
        heading: "Failed",
      });
    }
  };

  const addToWishlist = async (data) => {
    try {
      const response = await api.put("/user/wishlist", data);
      if (response.data.statusCode === 200) {
        setLiked(liked ? false : true);
        addToast("Item Added To Wishlist", { type: "success" });
      }
    } catch (error) {
      // You can access the error response like this:
      const errorMsg =
        error.response?.data?.message || error.message || "Unknown error";

      if (error.response.data.statusCode === 409) {
        addToast("Product already in wishlist", { type: "success" });
      } else {
        addToast(`Unable to add to Wishlist: ${errorMsg}`, {
          type: "error",
          heading: "Failed",
        });
      }
    }
  };

  const [carts, setCarts] = useState([]);
  const fetchCarts = async () => {
    try {
      const response = await api.get("/user/carts");
      const retrievedCarts = response?.data?.data?.carts || [];
      setCarts(retrievedCarts);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      //show login modal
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

  const handleAddToWishlist = () => {
    if (!isAuthenticated) {
      setDisplayLoginModal(true);
    } else {
      addToWishlist({ id: product.id });
    }
  };

  const addToCart = (cart_id) => {
    const data = {
      cart_id: cart_id,
      variant_id: selectedVariant.variant_id,
      size: selectedSize,
      quantity: 1,
    };
    addItemToCart(data);
  };

  const [displayCreateCart, setDisplayCreateCart] = useState(false);
  const toggleCreateCart = () => {
    setDisplayCarts(false);
    setDisplayCreateCart(!displayCreateCart);
  };

  const createCart = async () => {
    const data = { name: getValues("name") };
    try {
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
    }
  };

  const handleCreateCart = () => {
    createCart();
  };

  return (
    <>
      <div className="product">
        <div className="illustration">
          <img src={getMainImage()} alt="product-image" />
          <div className="top-info">
            <span className="type">Just in</span>
            <span onClick={handleAddToWishlist} className="like">
              <img
                src={
                  liked
                    ? "/images/icons/heart-fill.svg"
                    : "/images/icons/heart-line.svg"
                }
              />
            </span>
          </div>
        </div>
        <div className="details">
          <span>Nike</span>
          <div>
            <div>
              <h4 onClick={() => router.push(`/products/${product.slug}`)}>
                {product.name}
              </h4>
              <span className="price">
                $
                {(
                  product.price -
                  (product.discount / 100) * product.price
                ).toFixed(2)}
              </span>
              <span className="old-price">${product.price.toFixed(2)}</span>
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
              <h4>Select Cart</h4>{" "}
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
                  {carts.length > 0
                    ? carts.map((cart) => (
                        <div key={cart.id}>
                          <img src="/images/icons/shopping-cart.svg" />
                          <div>
                            <h4
                              onClick={() => addToCart(cart.id)}
                              style={{ marginBottom: "0px", cursor: "pointer" }}
                            >
                              {cart.name}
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
                    : "No Cart added"}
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
              <h4> Not Logged In</h4>{" "}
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
              <h4> Create New Cart</h4>{" "}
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
                Create Cart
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
