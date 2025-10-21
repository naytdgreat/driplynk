"use client";
import { useState, useEffect, useRef } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import "../../../src/styles/styles.css";
//import "../../../src/styles/admin.css";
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
import {
  calculateAverageRating,
  cleanAndFormat,
  trimString,
} from "@/common/commonFunctions";
import Loader from "../loader";
import { IoMdHeart, IoMdHeartDislike, IoMdHeartEmpty } from "react-icons/io";
import RecommendedProducts from "./recommendedProducts";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  FreeMode,
  Navigation as SwiperNavigation,
  Thumbs,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import ZoomableSlide from "./zoomableSlide";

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
    throw error;
  }
}

async function getVirtualTryOnImage(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/api/vto-preview${queryString ? `?${queryString}` : ""}`
    );

    // if (!response.ok) {
    //   throw new Error("Failed to fetch products");
    // }
    return await response.json();
  } catch (error) {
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
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [mainSwiper, setMainSwiper] = useState(null); // Add this state for main swiper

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

  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [liked, setLiked] = useState(false);

  const fetchWishlist = async () => {
    try {
      setWishlistLoading(true);
      const response = await api.get(`/user/wishlist?limit=1000&page=1`);
      const wishlistData = response?.data?.data || response?.data || response;
      const items = wishlistData?.wishlist || [];
      setLiked(
        items.some((product) => product.id === data.data.product.id)
          ? true
          : false
      );
    } catch (error) {
      setError(error.message || "Failed to load wishlist");
    } finally {
      setWishlistLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    }
  }, [isAuthenticated]);

  const [carts, setCarts] = useState([]);

  const fetchCarts = async () => {
    try {
      const response = await api.get("/user/carts");
      const retrievedCarts = response?.data?.data?.carts || [];
      setCarts(retrievedCarts);
    } catch (error) {
      //show login modal
    }
  };

  // const addToWishlist = async (data) => {
  //   try {
  //     const response = await api.put("/user/wishlist", data);
  //     if (
  //       response.data.statusCode === 200 ||
  //       response.data.statusCode === 201
  //     ) {
  //       addToast("Item Added To Wishlist", { type: "success" });
  //     }
  //   } catch (error) {
  //     // You can access the error response like this:
  //     const errorMsg =
  //       error.response?.data?.message || error.message || "Unknown error";

  //     if (error.response.data.statusCode === 409) {
  //       addToast("Product already in wishlist", { type: "success" });
  //     } else {
  //       addToast(`Unable to add to Wishlist: ${errorMsg}`, {
  //         type: "error",
  //         heading: "Failed",
  //       });
  //     }
  //   }
  // };

  const [addLoading, setAddLoading] = useState(false);
  const addToWishlist = async () => {
    try {
      setAddLoading(true);
      if (liked) {
        const response = await api.delete(
          `/user/wishlist/${data.data.product.id}`
        );
        if (
          response.data.statusCode === 200 ||
          response.data.statusCode === 201
        ) {
          setLiked(false);
          addToast("Item Removed From Wishlist", { type: "error" });
        }
      } else {
        const response = await api.put("/user/wishlist", {
          id: data.data.product.id,
        });
        if (response.data.statusCode === 201) {
          setLiked(true);
          addToast("Item Added To Wishlist", { type: "success" });
        }
      }
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || error.message || "Unknown error";
      if (errorMsg.includes("already in wishlist")) {
        setLiked(true); // Force set to liked if API says it's already there
      } else {
        addToast(errorMsg, { type: "error", heading: "Failed" });
      }
    } finally {
      setAddLoading(false);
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
      addToast(error.response.data.errors.error, {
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
  // const variants =
  //   product?.product_variants?.filter((variant) => variant.status === "live") ||
  //   [];

  const variants = product?.product_variants || [];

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

    // Find the starting index of the selected variant's images in the images array
    let imageStartIndex = 0;
    for (let i = 0; i < index; i++) {
      imageStartIndex += 1 + (variants[i]?.images?.side_images?.length || 0); // main image + side images
    }

    // Slide to the main image of the selected variant
    if (mainSwiper) {
      mainSwiper.slideTo(imageStartIndex);
    }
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
      //show login modal
      console.log(error);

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
  const [previewUrl, setPreviewUrl] = useState(null);

  const [loading, setLoading] = useState(false);

  const handleTryOn = async () => {
    try {
      setLoading(true); // Start loading
      const data = {
        product_id: product.id,
        product_image: selectedVariant.images.main_image,
        ...(isAuthenticated && { user_id: user.id }),
      };

      // Trigger any additional logic when Try-On is displayed
      const response = await getVirtualTryOnImage(data);

      if (response.statusCode === 200) {
        setPreviewUrl(response.data.preview_url || null);
        setDisplayTryOn(true);
      } else {
        addToast(response.message, { type: "error" });
      }
    } catch (error) {
      addToast("Failed to load virtual try-on", { type: "error" });
    } finally {
      setLoading(false); // Stop loading regardless of success or error
    }
  };

  const [showSizeSample, setShowSizeSample] = useState(false);
  const toggleSizeSample = () => {
    setShowSizeSample((prev) => !prev);
  };

  const [sampleSizes, setSampleSizes] = useState([
    { label: "3XS", chest: "32" },
    { label: "2XS", chest: "34" },
    { label: "XS", chest: "36" },
    { label: "S", chest: "38" },
    { label: "M", chest: "40" },
    { label: "L", chest: "42" },
    { label: "XL", chest: "44" },
    { label: "2XL", chest: "46-48" },
    { label: "3XL", chest: "48-50" },
    { label: "4XL", chest: "50-52" },
  ]);

  const [sampleSizesInternational, setSampleSizesInternational] = useState([
    {
      eu: "26",
      uk: "26",
      us: "26",
      de: "26",
      es: "26",
    },
    {
      eu: "28",
      uk: "28",
      us: "28",
      de: "28",
      es: "28",
    },
    {
      eu: "30",
      uk: "30",
      us: "30",
      de: "30",
      es: "30",
    },
    {
      eu: "32",
      uk: "32",
      us: "32",
      de: "32",
      es: "32",
    },
    {
      eu: "34",
      uk: "34-36",
      us: "34-36",
      de: "34-36",
      es: "34-36",
    },
    {
      eu: "36",
      uk: "38-40",
      us: "38-40",
      de: "38-40",
      es: "38-40",
    },
    {
      eu: "38",
      uk: "42-44",
      us: "42-44",
      de: "42-44",
      es: "42-44",
    },
    {
      eu: "40",
      uk: "46-48",
      us: "46-48",
      de: "46-48",
      es: "46-48",
    },
    {
      eu: "42",
      uk: "50-52",
      us: "50-52",
      de: "50-52",
      es: "50-52",
    },
  ]);

  const [measurementUnit, setMeasurementUnit] = useState("in");

  const handleUnitChange = (unit) => {
    if (unit === "cm" && measurementUnit !== "cm") {
      const convertToCm = (inches) => (parseFloat(inches) * 2.54).toFixed(1);

      const updatedSampleSizes = sampleSizes.map((size) => ({
        ...size,
        chest: convertToCm(size.chest),
      }));

      const updatedSampleSizesInternational = sampleSizesInternational.map(
        (size) => ({
          eu: convertToCm(size.eu),
          uk: convertToCm(size.uk),
          us: convertToCm(size.us),
          de: convertToCm(size.de),
          es: convertToCm(size.es),
        })
      );

      setSampleSizes(updatedSampleSizes);
      setSampleSizesInternational(updatedSampleSizesInternational);
    } else if (unit === "in" && measurementUnit !== "in") {
      // Reset to original IN values if needed
      setSampleSizes([
        { label: "3XS", chest: "32" },
        { label: "2XS", chest: "34" },
        { label: "XS", chest: "36" },
        { label: "S", chest: "38" },
        { label: "M", chest: "40" },
        { label: "L", chest: "42" },
        { label: "XL", chest: "44" },
        { label: "2XL", chest: "46-48" },
        { label: "3XL", chest: "48-50" },
        { label: "4XL", chest: "50-52" },
      ]);

      setSampleSizesInternational([
        {
          eu: "26",
          uk: "26",
          us: "26",
          de: "26",
          es: "26",
        },
        {
          eu: "28",
          uk: "28",
          us: "28",
          de: "28",
          es: "28",
        },
        {
          eu: "30",
          uk: "30",
          us: "30",
          de: "30",
          es: "30",
        },
        {
          eu: "32",
          uk: "32",
          us: "32",
          de: "32",
          es: "32",
        },
        {
          eu: "34",
          uk: "34-36",
          us: "34-36",
          de: "34-36",
          es: "34-36",
        },
        {
          eu: "36",
          uk: "38-40",
          us: "38-40",
          de: "38-40",
          es: "38-40",
        },
        {
          eu: "38",
          uk: "42-44",
          us: "42-44",
          de: "42-44",
          es: "42-44",
        },
        {
          eu: "40",
          uk: "46-48",
          us: "46-48",
          de: "46-48",
          es: "46-48",
        },
        {
          eu: "42",
          uk: "50-52",
          us: "50-52",
          de: "50-52",
          es: "50-52",
        },
      ]);
    }
    setMeasurementUnit(unit);
  };

  //zoom effect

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
            <span>{trimString(cleanAndFormat(product.name), 60)}</span>
          </Link>
        </div>
      </div>
      <div className="product-detail">
        <div className="illustration">
          {/* <div className="list">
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
            <div onClick={() => handleTryOn()} className="tryon-init">
              <img
                src="/images/illustrations/driplynk-favicon.svg"
                alt="heart"
              />
              {loading ? <Loader margin="0px 10px" /> : "Try-On"}
            </div>
          </div> */}
          <div className="prodetail">
            {images.length > 0 ? (
              <>
                {/* Thumbnails Swiper - Vertical */}
                <Swiper
                  onSwiper={setThumbsSwiper}
                  direction="vertical" // Add this for vertical layout
                  spaceBetween={10}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, SwiperNavigation, Thumbs]} // Fixed module name
                  className="mySwiper"
                >
                  {images.map((image, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <img src={image} alt={`thumbnail-${index}`} />
                      </SwiperSlide>
                    );
                  })}
                </Swiper>

                {/* Main Swiper - Horizontal */}
                <Swiper
                  style={{
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                  }}
                  spaceBetween={10}
                  navigation={true}
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[FreeMode, SwiperNavigation, Thumbs]} // Fixed module name
                  className="mySwiper2"
                  onSwiper={setMainSwiper} // Add this to capture main swiper instance
                >
                  {images.map((image, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <ZoomableSlide
                          image={image}
                          alt={`product-${index}`}
                          zoomLevel={2.0} // You can adjust this per slide if needed
                        />
                        <div
                          onClick={() => handleTryOn()}
                          className="tryon-init"
                        >
                          <img
                            src="/images/illustrations/driplynk-favicon.svg"
                            alt="heart"
                          />
                          {loading ? <Loader margin="0px 10px" /> : "Try-On"}
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </>
            ) : (
              "No Product Image"
            )}
          </div>
        </div>
        <div className="description">
          <div className="top">
            <Link href={`/brands/${product.brand_id}`}>{product.brand}</Link>
            <h3>{cleanAndFormat(product.name)}</h3>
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
                <span onClick={toggleSizeSample}>View sample</span>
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
              Add to wishlist {liked ? <IoMdHeart /> : <IoMdHeartEmpty />}
            </button>
            <button onClick={handleAddToCart} className="active">
              Add to Cart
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
          {activeTab === "style" && (
            <RecommendedProducts
              product_id={product.id}
              categoryRef={product.category_id}
            />
          )}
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
      <div className={`desc-div ${showSizeSample ? "show" : ""}`}>
        <Backdrop />
        <div className="modal-container">
          <div className="modal">
            <header>
              <h3>Size Guide</h3>
              <img
                onClick={toggleSizeSample}
                className="close"
                src="/images/icons/close.svg"
              />
            </header>
            <div className="content-wrapper">
              <div className="body">
                <h4>Body Measurements</h4>
                <div className="size-header">
                  <span>Men's Clothing</span>
                  <div className="button-options">
                    <button
                      onClick={() => handleUnitChange("in")}
                      className={`${measurementUnit === "in" ? "active" : ""}`}
                    >
                      IN
                    </button>
                    <button
                      onClick={() => handleUnitChange("cm")}
                      className={`${measurementUnit === "cm" ? "active" : ""}`}
                    >
                      CM
                    </button>
                  </div>
                </div>
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Chest</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleSizes.map((size, index) => (
                      <tr key={index}>
                        <td>{size.label}</td>
                        <td>{size.chest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <h5>International Size Conversions</h5>
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>EU</th>
                      <th>UK</th>
                      <th>US</th>
                      <th>DE</th>
                      <th>ES</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleSizesInternational.map((size, index) => (
                      <tr key={index}>
                        <td>Chest {size.eu}</td>
                        <td>Chest {size.uk}</td>
                        <td>Chest {size.us}</td>
                        <td>Chest {size.de}</td>
                        <td>Chest {size.es}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="how-to-measure">
                  <h5>How to measure</h5>
                  <ol>
                    <li>Neck - Measure around neck base where shirt fits.</li>
                    <li>
                      Chest - Measure around fullest part with arms lowered for
                      the most accurate measurement. Make sure the tape is flat
                      across the back.
                    </li>
                    <li>
                      Waist - Measure around the narrowest point on the
                      waistline.
                    </li>
                    <li>
                      Hips - Feet together, measure around the fullest part.
                    </li>
                    <li>
                      Inside Leg - Measure around neck base where shirt fits.
                    </li>
                  </ol>
                </div>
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
                <h5 style={{ textAlign: "center" }}>Virtual Tryon</h5>
              </div>
              <div className="photo-section">
                {previewUrl && <img src={previewUrl} alt="sample-photo" />}
              </div>
              <span onClick={() => setDisplayTryOn(false)} className="close">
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
