"use client";
import { useState, useRef, useEffect } from "react";
import Navigation from "../../../components/ui/common/navigation/navigation";
import Filter from "../../../components/ui/products/filter";
import Product from "../../../components/ui/products/product";
import Sort from "../../../components/ui/products/sort";
import "../../../src/styles/styles.css";
import api from "@/api/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

function useScreenSize() {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screenSize;
}

export default function Wishlist() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated, router]);

  const [filter, setFilter] = useState(false);
  const { width, height } = useScreenSize();
  console.log(width);
  const [four, setFour] = useState(false);
  const ref = useRef(null);
  const toggleFilter = () => {
    setFilter(filter ? false : true);
    setFour(filter && width > 1300 ? true : false);
  };

  const [filterParams, setFilterParams] = useState({ page: 1, limit: 6 });

  const [wishlist, setWishlist] = useState([]);

  const fetchWishlist = async (more = false) => {
    try {
      const response = await api.get("/user/wishlist");
      const retrievedWishlist = response?.data?.data?.wishlist || [];
      if (more) {
        setWishlist((prevCarts) => [...prevCarts, ...retrievedWishlist]);
      } else {
        setWishlist(retrievedWishlist);
      }
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      //show login modal
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchFilteredProducts = async (more = false) => {
    try {
      setLoading(true);
      const data = await getFilteredProducts(filterParams);
      const retrievedProducts = data?.data?.products || [];

      if (more) {
        setProducts((prevProducts) => [...prevProducts, ...retrievedProducts]);
      } else {
        setProducts(retrievedProducts);
      }
      setPagination(data?.data?.pagination || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSelection = (data) => {
    if (data.type === "category") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        category_id: data.category_id,
      }));
    }
    if (data.type === "price") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        min_price: data.min_price,
        max_price: data.max_price,
      }));
    }
    if (data.type === "gender") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        gender: data.gender,
      }));
    }
    if (data.type === "date_range") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        date_range: data.date_range,
      }));
    }
    if (data.type === "available") {
      setFilterParams((prevParams) => ({
        ...prevParams,
        available: data.available,
      }));
    }
  };

  const handleFiltering = () => {
    fetchFilteredProducts();
  };

  const resetFilter = () => {
    setError(false);
    setParams({
      page: 1,
      per_page: 6,
      limit: 6,
      sort: "created_at",
      order: "DESC",
    });
  };
  //console.log(width);

  return (
    <div className="Wishlistpage">
      <Navigation />
      <div className="shop-header">
        <h2>Wishlist</h2>
        <div className="count-total">
          <div>
            <h2>
              10 <span>items</span>
            </h2>
          </div>
          <div>
            <h2>
              $600 <span>total</span>
            </h2>
          </div>
        </div>
        <div>
          <div className="toggle-filter">
            <span>Show filter</span>
            <img
              onClick={toggleFilter}
              src={
                filter
                  ? "/images/icons/toggle-on.png"
                  : "/images/icons/toggle-off.png"
              }
            />
          </div>
          <Sort />
        </div>
      </div>
      <div className="main">
        <aside className={`${filter ? "" : "off"}`}>
          <div className="filtering">
            <Filter name="Category" onSelect={handleFilterSelection} />
            <Filter name="Gender" onSelect={handleFilterSelection} />
            <Filter name="Price" onSelect={handleFilterSelection} />
            <Filter name="Date Range" onSelect={handleFilterSelection} />
            <Filter name="Availability" onSelect={handleFilterSelection} />
          </div>
          <div className="filter-submit">
            <button onClick={resetFilter}>Reset</button>
            <button onClick={handleFiltering}>Apply Filter</button>
          </div>
        </aside>
        <div className="content">
          <div className={`product-list ${four ? "setfour" : ""}`}>
            {wishlist.length > 0 ? (
              wishlist.map((product) => (
                <Product key={product.id} product={product} />
              ))
            ) : (
              <div>No products to display</div>
            )}
          </div>
          <div className="load-more"></div>
        </div>
      </div>
    </div>
  );
}
