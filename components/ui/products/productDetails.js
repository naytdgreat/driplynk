"use client";
import { useState, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";
import "../../../src/styles/login.css";
import Review from "../../../components/ui/products/review";
import Product from "../../../components/ui/products/product";
import Backdrop from "../../../components/ui/common/backdrop";
import ProductReviewOverview from "../../../components/ui/products/productReviewOverview";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import SimilarProducts from "./similarProducts";
import api from "@/api/api";
import { selectActiveCart } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "@/hooks/useAuth";
import { setActiveCart } from "@/redux/actions/uiActions";
import { Toast, useToast } from "@/hooks/toast";
import InputTwo from "../forms/inputTwo";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { calculateAverageRating, trimString } from "@/common/commonFunctions";

async function getProductReviews(product_id, params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/reviews/${product_id}${queryString ? `?${queryString}` : ""}`
    );
    return await response.json();
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
}

const ProductDetailPage = ({ data }) => {
  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  //
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewSummary, setReviewSummary] = useState({});
  const [reviewsError, setReviewsError] = useState(false);
  const [reviewsPagination, setReviewsPagination] = useState(null);
  const [reviewsParams, setReviewsParams] = useState({
    date_range: "all_time",
    sort: "latest",
    page: 1,
    limit: 6,
  });
  //

  const { toasts, addToast, removeToast } = useToast();
  const pathname = usePathname(); // e.g., "/products"
  const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  const dispatch = useDispatch();
  const { isAuthenticated, user } = useAuth();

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

  const addToWishlist = async (data) => {
    try {
      const response = await api.put("/user/wishlist", data);
      if (response.data.statusCode === 200) {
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

  const addItemToCart = async (data) => {
    try {
      const response = await api.put("/user/cart", data);
      if (response.data.statusCode === 200) {
        setDisplayCarts(false);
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

  const activeCart = useSelector(selectActiveCart);

  const [displayCarts, setDisplayCarts] = useState(false);
  const toggleDisplayCarts = () => {
    setDisplayCarts(!displayCarts);
  };

  const router = useRouter();
  const { product } = data.data;

  const [activeTab, setActiveTab] = useState("reviews");
  const [descDisplay, setDescDisplay] = useState(false);

  const toggleDescDisplay = () => {
    setDescDisplay(!descDisplay);
  };

  // In your component
  const variants =
    product?.product_variants?.filter((variant) => variant.status === "live") ||
    [];

  console.log(variants);

  const [selectedVariant, setSelectedVariant] = useState(
    variants ? variants[0] : null
  );

  // Extract all images (main + side) into a single array
  const images = variants.flatMap((variant) => [
    variant.images.main_image,
    ...variant.images.side_images,
  ]);

  const handleSelectedVariant = (index) => {
    setSelectedVariant(variants[index]);
    setSizes(getSortedSizes(variants[index]?.available_sizes));
    console.log(selectedVariant);
  };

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

  const switchTab = (tab) => {
    if (tab === "reviews") {
      setActiveTab("reviews");
    } else if (tab === "style") {
      setActiveTab("style");
    } else if (tab === "similar") {
      setActiveTab("similar");
    }
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const slideTo = (newIndex, dir) => {
    if (isAnimating || newIndex === currentIndex) return;

    setIsAnimating(true);
    setDirection(dir);

    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsAnimating(false);
      setDirection(null);
    }, 300); // Match this with your CSS animation duration
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    slideTo(nextIndex, "right");
  };

  const goToPrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    slideTo(prevIndex, "left");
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

  const handleDefaultCart = (cart_id) => {
    dispatch(setActiveCart(cart_id));
  };

  const currentUrl = `${window.location.origin}${router.asPath}`;
  console.log(currentUrl);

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

  const fetchReviews = async (more = false) => {
    try {
      setReviewsLoading(true);
      const data = await getProductReviews(product.id, reviewsParams);
      const retrievedReviews = data?.data?.reviews || [];
      const retrievedSummary = data?.data?.rating_summary || {
        "1_star": 0,
        "2_star": 0,
        "3_star": 0,
        "4_star": 0,
        "5_star": 0,
      };

      const averageRating = calculateAverageRating(retrievedSummary);

      if (more) {
        setReviews((prevReviews) => [...prevReviews, ...retrievedReviews]);
      } else {
        setReviews(retrievedReviews);
      }

      setReviewSummary({
        distribution: {
          1: retrievedSummary["1_star"],
          2: retrievedSummary["2_star"],
          3: retrievedSummary["3_star"],
          4: retrievedSummary["4_star"],
          5: retrievedSummary["5_star"],
        },
        total: Object.values(retrievedSummary).reduce(
          (sum, count) => sum + count,
          0
        ),
      });

      setAverageRating(averageRating);
      setReviewsPagination(data?.data?.pagination || null);
    } catch (err) {
      setReviewsError(err.message);
    } finally {
      setReviewsLoading(false);
    }
  };

  // Add this useEffect to fetch reviews when params or product changes
  useEffect(() => {
    if (product?.id) {
      fetchReviews();
    }
  }, [product?.id, reviewsParams]);
  //

  // Add these handler functions
  const loadMoreReviews = () => {
    if (reviewsPagination?.has_next) {
      setReviewsParams((prevParams) => ({
        ...prevParams,
        page: prevParams.page + 1,
      }));
    }
  };

  const handleReviewsFilterChange = (newParams) => {
    setReviewsParams((prev) => ({
      ...prev,
      ...newParams,
      page: 1, // Reset to first page when filters change
    }));
  };
  //

  const [displayTryOn, setDisplayTryOn] = useState(false);
  const toggleTryOn = (value) => {
    setDisplayTryOn(value);
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <Link href="/">
            <span>Shop</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link>
          {/* <Link href="#">
            <span>New Arrivals</span>
            <img src="/images/icons/arrow-right.svg" />
          </Link> */}
          <Link href="#">
            <span>{trimString(product.name, 60)}</span>
          </Link>
        </div>
      </div>
      <div className="product-detail">
        <div className="illustration">
          <div className="list">
            {images.map((src, index) => (
              <div
                key={index}
                onClick={() =>
                  slideTo(index, index > currentIndex ? "right" : "left")
                }
                className={currentIndex === index ? "active" : ""}
              >
                <img src={src} alt={`thumb-${index}`} />
              </div>
            ))}
          </div>

          <div className="selected-photo">
            <div className="selected-photo-container">
              <img
                src={images[currentIndex]}
                alt="Selected"
                className={`sliding-image ${
                  direction === "left"
                    ? "slide-left"
                    : direction === "right"
                    ? "slide-right"
                    : ""
                }`}
              />
            </div>
            <div className="navg">
              <nav>
                <img
                  src="/images/icons/arrow-left.svg"
                  alt="arrow left"
                  onClick={goToPrev}
                  style={{ cursor: "pointer" }}
                />
                <img
                  src="/images/icons/arrow-right.svg"
                  alt="arrow right"
                  onClick={goToNext}
                  style={{ cursor: "pointer" }}
                />
              </nav>
            </div>
            <div
              onClick={() => setDisplayTryOn(!displayTryOn)}
              className="tryon-init"
            >
              <img
                src="/images/illustrations/driplynk-favicon.svg"
                alt="heart"
              />
              Try-On
            </div>
          </div>
        </div>
        <div className="description">
          <div className="top">
            <Link href={`/brands/${product.brand_id}`}>{product.brand}</Link>
            <h3>{product.name}</h3>
            <div>
              <span className="price">
                $
                {(
                  product.price -
                  (product.discount / 100) * product.price
                ).toFixed(2)}
              </span>
              <span className="old-price">${product.price.toFixed(2)}</span>
            </div>
          </div>
          <div className="variants">
            <h5>Colors</h5>
            <span>{selectedVariant.color}</span>
            <div>
              {variants &&
                variants.map((variant, index) => (
                  <div key={variant.variant_id}>
                    <img
                      onClick={() => handleSelectedVariant(index)}
                      src={
                        variant.images.main_image
                          ? variant.images.main_image
                          : variant.images.side_images[0]
                      }
                      alt="variant"
                    />
                  </div>
                ))}
            </div>
          </div>
          <div className="sizes">
            <div className="sec-header">
              <div>
                <strong>Sizes</strong>
              </div>
              <div>
                <span>View sample</span>
              </div>
            </div>
            <div className="object-sizes">
              {sizes.map((size) => (
                <span
                  key={size.id}
                  className={selectedSize === size.value ? "active" : ""}
                  onClick={() => handleSelectedSize(size.value)}
                >
                  {size.value}
                </span>
              ))}
            </div>
          </div>
          <div className="buttons">
            <button onClick={handleAddToWishlist}>
              Add to wishlist <img src="/images/icons/heart-line.svg" />
            </button>
            <button onClick={handleAddToCart} className="active">
              Add to Cart(0)
            </button>
          </div>
          <div className="desc" onClick={toggleDescDisplay}>
            <span>Item Description</span>
            <img src="/images/icons/information-diamond.svg" />
          </div>
        </div>
      </div>
      <div className="details-tabs">
        <div className="tabs">
          <div
            onClick={() => switchTab("reviews")}
            className={activeTab === "reviews" ? "active" : ""}
          >
            Rating and Reviews
          </div>
          <div
            onClick={() => switchTab("style")}
            className={activeTab === "style" ? "active" : ""}
          >
            How to style
          </div>
          <div
            onClick={() => switchTab("similar")}
            className={activeTab === "similar" ? "active" : ""}
          >
            Similar Products
          </div>
        </div>
        <div className="content">
          {activeTab === "reviews" && (
            <ProductReviewOverview
              product_id={product.id}
              display=""
              reviews={reviews}
              pagination={reviewsPagination}
              onLoadMore={loadMoreReviews}
              onFilterChange={handleReviewsFilterChange}
              currentParams={reviewsParams}
              loading={reviewsLoading}
            />
          )}
          {activeTab === "style" && <SimilarProducts product_id={product.id} />}
          {activeTab === "similar" && (
            <SimilarProducts product_id={product.id} />
          )}
        </div>
      </div>
      <div className={`desc-div ${descDisplay ? "show" : ""}`}>
        <Backdrop />
        <div className="modal-container">
          <div className="modal">
            <header>
              <h4>Item Description</h4>
              <img
                onClick={toggleDescDisplay}
                className="close"
                src="/images/icons/close.svg"
              />
            </header>
            <div className="content-wrapper">
              <div className="body">
                <p>{product.description || "No description available."}</p>
                <h4>Product Details</h4>
                <p>{product.product_details || "No description available."}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`cart-remove ${displayCarts ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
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
        <div className="action-container">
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
        <div className="action-container">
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
      {displayTryOn && (
        <div className="backdrop">
          <div className="modal-container">
            <div className="sample-frame">
              <div className="header">
                <h5>Front View</h5>
                <span>Use photo with this orientation</span>
              </div>
              <div className="photo-section">
                <img
                  src="/images/illustrations/sample-photo.png"
                  alt="sample-photo"
                />
              </div>
              <span onClick={() => toggleTryOn(false)} className="close">
                <img src="/images/icons/close.svg" />
              </span>
            </div>
          </div>
        </div>
      )}

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default ProductDetailPage;
