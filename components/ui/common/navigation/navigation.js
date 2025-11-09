"use client";
import { useState, useEffect } from "react";
import AccountDropdown from "./accountDropdown";
import NavNotifications from "./navNotifications";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { selectActiveNav } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNav } from "@/redux/actions/uiActions";
import LoginModal from "../loginModal";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import Input from "../../forms/input";
import { useForm } from "react-hook-form";
import { trimString } from "@/common/commonFunctions";
import { logoutUser } from "@/redux/actions/authActions";
import Backdrop from "../backdrop";
import { IoWarning } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { RiShoppingCart2Line } from "react-icons/ri";
import Loader from "../../loader";
import { useTranslations } from "next-intl";

async function search(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" +
        `/product/search${queryString ? `?${queryString}` : ""}`
    );
    return await response.json();
  } catch (error) {
    throw error;
  }
}

const Navigation = () => {
  const nv = useTranslations("navigation");
  const pathname = usePathname(); // e.g., "/products"
  const searchParams = useSearchParams(); // URL query params (e.g., "?id=123")
  const currentPath = `${pathname}${
    searchParams.toString() ? `?${searchParams.toString()}` : ""
  }`;

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  const { acctDrpDisplay, setAcctDrpDisplay } = useState(false);
  const toggleAcctDrpDisplay = () => {
    setAcctDrpDisplay(acctDrpDisplay ? false : true);
  };

  const dispatch = useDispatch();
  const activeNav = useSelector(selectActiveNav);

  const switchNav = (selected) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    } else {
      dispatch(setActiveNav(selected));
      router.push(`/${selected}`);
    }
  };

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const [results, setResults] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const getSearchResult = async (params, more = false) => {
    try {
      setLoading(true);
      const data = await search(params);
      const retrievedResult = data?.data?.products || [];
      setResults(retrievedResult);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (data) => {
    setShowHistory(false);
    if (isAuthenticated) {
      data.user_id = user.id;
    }
    setShowSearch(true);
    getSearchResult(data);

    // Store search query in localStorage
    const searchQueries = JSON.parse(
      localStorage.getItem("searchQueries") || "[]"
    );

    // Add new query if it's not already in the array
    if (data.query && !searchQueries.includes(data.query)) {
      const updatedQueries = [data.query, ...searchQueries].slice(0, 10);
      localStorage.setItem("searchQueries", JSON.stringify(updatedQueries));
      setSearchHistory(updatedQueries); // Update state
    }
  };

  const handleSearchRouting = (slug) => {
    // Store product ID in localStorage
    const productSearched = JSON.parse(
      localStorage.getItem("productSearched") || "[]"
    );

    // Add new product if it's not already in the array
    if (slug && !productSearched.includes(slug)) {
      const updatedProducts = [slug, ...productSearched].slice(0, 10); // Keep only last 10 products
      localStorage.setItem("productSearched", JSON.stringify(updatedProducts));
    }
    setShowSearch(false);
    router.push(`/products/${slug}`);
  };

  const getSearchHistory = () => {
    // Fetch search history from localStorage
    try {
      return JSON.parse(localStorage.getItem("searchQueries") || []);
    } catch (error) {
      return [];
    }
  };

  const getProductSearched = () => {
    // Fetch product search history from localStorage
    try {
      return JSON.parse(localStorage.getItem("productSearched") || []);
    } catch (error) {
      return [];
    }
  };

  const [searchHistory, setSearchHistory] = useState(getSearchHistory());
  const [productSearch, setProductSearch] = useState(getProductSearched());

  const clearHistory = () => {
    // Clear both product searched and search history
    localStorage.removeItem("searchQueries");
    localStorage.removeItem("productSearched");
    setSearchHistory([]);
    setProductSearch([]);
  };

  const removeSearchQuery = (queryToRemove) => {
    // Remove item from search history
    const updatedQueries = searchHistory.filter(
      (query) => query !== queryToRemove
    );
    localStorage.setItem("searchQueries", JSON.stringify(updatedQueries));
    setSearchHistory(updatedQueries);
  };

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const [logoutProcessing, setLogoutProcessing] = useState(false);

  const handleLogout = () => {
    setLogoutProcessing(true);
    dispatch(logoutUser());
    setShouldRedirect(true);
  };

  useEffect(() => {
    if (shouldRedirect) {
      router.push("/login");
    }
  }, [shouldRedirect, router]);

  return (
    <>
      <div className="navigation">
        <Link href={"/"} className="logo">
          <img src="/images/icons/driplynk-logo.svg" />
        </Link>
        <nav className="links">
          <Link href={"/"} className={pathname === "/" ? "active" : ""}>
            {nv("shop")}
          </Link>
          <Link href={"/men"} className={pathname === "/men/" ? "active" : ""}>
            {nv("men")}
          </Link>
          <Link
            href={"/women"}
            className={pathname === "/women/" ? "active" : ""}
          >
            {nv("women")}
          </Link>
          <Link
            href={"/kids"}
            className={pathname === "/kids/" ? "active" : ""}
          >
            {nv("kids")}
          </Link>
          <Link
            href={"/brands"}
            className={pathname === "/brands/" ? "active" : ""}
          >
            {nv("brands")}
          </Link>
        </nav>
        <div className="search-info">
          <div className="search-area">
            <form onSubmit={handleSubmit(handleSearch)}>
              <Input
                type="text"
                name="query"
                placeholder={nv("searchPlaceholder")}
                inputThumbnail="/images/icons/search.svg"
                hasShow={false}
                errors={errors.search}
                margin="0 0 0px 0"
                width="full"
                {...register("query", {})}
              />
            </form>
          </div>
          <div className="info-area">
            <div
              className={activeNav === "wishlist" ? "active" : ""}
              onClick={() => switchNav("wishlist")}
            >
              <IoMdHeartEmpty />
            </div>
            {isAuthenticated && <NavNotifications />}

            <div
              className={activeNav === "carts" ? "active" : ""}
              onClick={() => switchNav("carts")}
            >
              <RiShoppingCart2Line />
              {/* <sup>4</sup> */}
            </div>

            <AccountDropdown onLogout={() => setShowLogoutModal(true)} />
          </div>
        </div>
      </div>
      {showSearch && (
        <div className="searchArena">
          <Link href={`/`}>
            <img src="/images/icons/driplynk-logo.svg" />
          </Link>
          <div className="content">
            <form onSubmit={handleSubmit(handleSearch)}>
              <Input
                type="text"
                name="query"
                placeholder="search..."
                inputThumbnail="/images/icons/search.svg"
                hasShow={false}
                errors={errors.search}
                width="full"
                margin="0 0 0px 0"
                {...register("query", {})}
              />
            </form>
            {!showHistory && (
              <div className="search-results">
                <div className="search-head">
                  <span>Results</span>
                  <span onClick={() => setShowHistory(true)}>History</span>
                </div>
                <div className="results">
                  {loading && <Loader />}
                  {error && <div>{error} </div>}
                  {!loading &&
                    !error &&
                    (results.length > 0 ? (
                      results.map((product) => {
                        const imgUrl =
                          product.product_variants[0].images.main_image;
                        return (
                          <Link
                            onClick={() => handleSearchRouting(product.slug)}
                            key={product.id}
                            href={`/products/${product.slug}`}
                          >
                            <div>
                              <img src={imgUrl} />
                              <h4>{trimString(product.name, 50)}</h4>
                            </div>
                            <span>${product.price}</span>
                          </Link>
                        );
                      })
                    ) : (
                      <div>No result found</div>
                    ))}
                </div>
              </div>
            )}

            {showHistory && (
              <div className="search-history">
                <div className="search-head">
                  <span>Recent Search</span>
                  <span onClick={clearHistory}>Clear all</span>
                </div>
                <div className="history">
                  {searchHistory.length > 0
                    ? searchHistory.map((item) => (
                        <span key={item}>
                          {item}
                          <img
                            onClick={() => removeSearchQuery(item)}
                            src="/images/icons/close.svg"
                            alt="Remove"
                          />
                        </span>
                      ))
                    : null}
                </div>
              </div>
            )}
          </div>
          <span onClick={() => setShowSearch(false)}>Close</span>
        </div>
      )}
      {showLoginModal && (
        <LoginModal
          currentPath={currentPath}
          onToggle={() => setShowLoginModal(!showLoginModal)}
        />
      )}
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
                <h4>Log out</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to log out of your account??
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
                <button
                  style={{ border: "none" }}
                  className="dcancel"
                  onClick={() => handleLogout()}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
