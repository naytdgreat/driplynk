"use client";
import Link from "next/link";
import "../../../styles/admin.css";
import { PiCalendarBlank, PiCubeLight } from "react-icons/pi";
import { BiExpandVertical, BiFontSize } from "react-icons/bi";
import { MdArrowForwardIos } from "react-icons/md";
import {
  RiCheckboxCircleFill,
  RiCheckLine,
  RiLayoutGridLine,
} from "react-icons/ri";
import { PiUsersThree } from "react-icons/pi";
import { CgLock, CgNotes } from "react-icons/cg";
import { RiReceiptLine } from "react-icons/ri";
import { RiMegaphoneLine } from "react-icons/ri";
import { RiSettings2Line } from "react-icons/ri";
import { PiHeadphones } from "react-icons/pi";
import Input from "../../../../components/ui/forms/input";
import { TbNotification } from "react-icons/tb";
import { FaCaretDown } from "react-icons/fa";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { RiStarSmileLine } from "react-icons/ri";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { useEffect, useState } from "react";
import Badge from "../../../../components/ui/common/badge";
import BulletText from "../../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";
import { RiStore2Line } from "react-icons/ri";
import { RiExpandUpDownLine } from "react-icons/ri";
import BulletWithBg from "../../../../components/ui/common/bulletWithBg";
import BadgeWithIcon from "../../../../components/ui/common/badgeWithIcon";
import { PiIntersectThreeLight } from "react-icons/pi";
import { TbPointFilled } from "react-icons/tb";
import { BsJournalText } from "react-icons/bs";
import { FaRegCircle } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import { TbHanger } from "react-icons/tb";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";
import AdminNavigation from "../../../../components/admin/navigation/adminNavigation";
import api from "@/api/api";
import {
  chunkArray,
  cleanAndFormat,
  convertTime,
  formatDate,
  formatToNumber,
  getYearRange,
  sortResult,
  trimString,
} from "@/common/commonFunctions";
import { useRouter } from "next/navigation";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import AddSeller from "../../../../components/admin/addSeller";
import CustomSelect from "../../../../components/ui/forms/select";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../../components/ui/loader";

const Dashboard = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const [loading, setLoading] = useState(false);
  const [salesGrowthLoading, setSalesGrowthLoading] = useState(false);
  const [orderGrowthLoading, setOrderGrowthLoading] = useState(false);
  const [customerGrowthLoading, setCustomerGrowthLoading] = useState(false);
  const [retailerGrowthLoading, setRetailerGrowthLoading] = useState(false);
  const [mostSellingProductsLoading, setMostSellingProductsLoading] =
    useState(false);
  const [salesOverviewLoading, setSalesOverviewLoading] = useState(false);
  const [sellersLoading, setSellersLoading] = useState(false);
  const [usersLoading, setUsersLoading] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [productsLoading, setProductsLoading] = useState(false);

  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [mostSellingProducts, setMostSellingProducts] = useState([]);
  const [salesGrowth, setSalesGrowth] = useState([]);
  const [orderGrowth, setOrderGrowth] = useState({
    currentOrders: 0,
    previousOrders: 0,
    percentageOrders: 0,
  });
  const [customerGrowth, setCustomerGrowth] = useState({
    currentCustomers: 0,
    previousCustomers: 0,
    percentageCustomers: 0,
  });
  const [retailerGrowth, setRetailerGrowth] = useState({
    currentRetailers: 0,
    previousRetailers: 0,
    percentageRetailers: 0,
  });
  const [salesOverview, setSalesOverview] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedYear, setSelectedYear] = useState(() => {
    return new Date(Date.now()).getFullYear();
  });
  const [years, setYears] = useState(getYearRange(2024));

  const fetchSalesGrowth = async () => {
    try {
      setSalesGrowthLoading(true);
      const response = await api.get("/dashboard/sales-growth-rate", {});
      const retrievedData = response?.data?.data || {};
      setSalesGrowth({
        currentSales: retrievedData.current_sales,
        previousSales: retrievedData.previous_sales,
        percentageChange: retrievedData.percentage_change,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setSalesGrowthLoading(false);
    }
  };
  const fetchOrderGrowth = async () => {
    try {
      setOrderGrowthLoading(true);
      const response = await api.get("/dashboard/order-growth-rate", {});
      const retrievedData = response?.data?.data || {};
      setOrderGrowth({
        currentOrders: retrievedData.current_orders,
        previousOrders: retrievedData.previous_orders,
        percentageChange: retrievedData.percentage_change,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setOrderGrowthLoading(false);
    }
  };
  const fetchCustomerGrowth = async () => {
    try {
      setCustomerGrowthLoading(true);
      const response = await api.get("/dashboard/users-growth-rate", {});
      const retrievedData = response?.data?.data || {};
      setCustomerGrowth({
        currentCustomers: retrievedData.current_customers,
        previousCustomers: retrievedData.previous_customers,
        percentageChange: retrievedData.percentage_change,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setCustomerGrowthLoading(false);
    }
  };
  const fetchRetailerGrowth = async () => {
    try {
      setRetailerGrowthLoading(true);
      const response = await api.get("/dashboard/retailers-growth-rate", {});
      const retrievedData = response?.data?.data || {};
      setRetailerGrowth({
        currentRetailers: retrievedData.current_retailers,
        previousRetailers: retrievedData.previous_retailers,
        percentageChange: retrievedData.percentage_change,
      });
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setRetailerGrowthLoading(false);
    }
  };

  const fetchMostSellingProducts = async () => {
    try {
      setMostSellingProductsLoading(true);
      const year = new Date(Date.now()).getFullYear();
      const response = await api.get("/dashboard/top-selling-products", {
        params: { limit: 6, year: year },
      });
      const retrievedData = response?.data?.data || {};
      setMostSellingProducts(
        sortResult(retrievedData.products, "total_sales", "desc")
      );
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setMostSellingProductsLoading(false);
    }
  };

  const fetchSalesOverview = async () => {
    try {
      setSalesOverviewLoading(true);
      const response = await api.get("/dashboard/sales-overview", {
        params: { limit: 3, year: selectedYear },
      });
      const retrievedData = response?.data?.data || {};
      setSalesOverview(retrievedData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setSalesOverviewLoading(false);
    }
  };

  const fetchSellers = async () => {
    try {
      setSellersLoading(true);
      const response = await api.get("/dashboard/sellers", {
        params: {
          page: 1,
          limit: 6,
        },
      });
      const retrievedData = response?.data?.data || [];
      setSellers(retrievedData.sellers);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setSellersLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setUsersLoading(true);
      const response = await api.get("/dashboard/users", {
        params: {
          page: 1,
          limit: 6,
        },
      });
      const retrievedData = response?.data?.data || [];
      setUsers(retrievedData.users);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const response = await api.get("/dashboard/orders", {
        params: {
          page: 1,
          limit: 4,
        },
      });
      const retrievedData = response?.data?.data || [];
      setOrders(retrievedData.orders);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setOrdersLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setProductsLoading(true);
      const response = await api.get("/dashboard/products", {
        params: {
          page: currentPage,
        },
      });
      const retrievedData = response?.data?.data || [];
      setProducts(retrievedData.products);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesGrowth();
    fetchOrderGrowth();
    fetchCustomerGrowth();
    fetchRetailerGrowth();
    fetchMostSellingProducts();
    fetchSellers();
    fetchUsers();
    fetchOrders();
    fetchProducts();
  }, []);

  useEffect(() => {
    fetchSalesOverview();
  }, [selectedYear]);

  const [hideNot, setHideNot] = useState(true);
  const handleSort = () => {
    console.log("Sorting...");
  };

  const [addSellerDisplay, setAddSellerDisplay] = useState(false);

  const shades = [
    { id: 1, dark: "rgba(51, 92, 255, 1)", light: "rgba(235, 241, 255, 1)" }, // Blue
    { id: 2, dark: "rgba(125, 82, 244, 1)", light: "rgba(239, 235, 255, 1)" }, // Purple
    { id: 3, dark: "rgba(71, 194, 255, 1)", light: "rgba(235, 248, 255, 1)" }, // Sky Blue
    { id: 4, dark: "rgba(46, 204, 113, 1)", light: "rgba(235, 255, 241, 1)" }, // Green
    { id: 5, dark: "rgba(255, 168, 0, 1)", light: "rgba(255, 248, 235, 1)" }, // Orange
    { id: 6, dark: "rgba(255, 92, 51, 1)", light: "rgba(255, 241, 235, 1)" }, // Coral
    { id: 7, dark: "rgba(155, 89, 182, 1)", light: "rgba(245, 235, 255, 1)" }, // Lavender
    { id: 8, dark: "rgba(26, 188, 156, 1)", light: "rgba(235, 255, 250, 1)" }, // Turquoise
    { id: 9, dark: "rgba(241, 196, 15, 1)", light: "rgba(255, 253, 235, 1)" }, // Yellow
    { id: 10, dark: "rgba(52, 152, 219, 1)", light: "rgba(235, 245, 255, 1)" }, // Light Blue
    { id: 11, dark: "rgba(142, 68, 173, 1)", light: "rgba(246, 235, 255, 1)" }, // Dark Purple
    { id: 12, dark: "rgba(39, 174, 96, 1)", light: "rgba(235, 255, 242, 1)" }, // Emerald
    { id: 13, dark: "rgba(44, 62, 80, 1)", light: "rgba(235, 239, 242, 1)" }, // Dark Slate
    { id: 14, dark: "rgba(22, 160, 133, 1)", light: "rgba(235, 255, 250, 1)" }, // Teal
    { id: 15, dark: "rgba(243, 156, 18, 1)", light: "rgba(255, 248, 235, 1)" }, // Golden
    { id: 16, dark: "rgba(41, 128, 185, 1)", light: "rgba(235, 244, 255, 1)" }, // Ocean Blue
    { id: 17, dark: "rgba(211, 84, 0, 1)", light: "rgba(255, 241, 235, 1)" }, // Burnt Orange
    { id: 18, dark: "rgba(189, 195, 199, 1)", light: "rgba(250, 250, 250, 1)" }, // Gray
    { id: 19, dark: "rgba(230, 126, 34, 1)", light: "rgba(255, 245, 235, 1)" }, // Pumpkin
    { id: 20, dark: "rgba(149, 165, 166, 1)", light: "rgba(245, 245, 245, 1)" }, // Silver
  ];

  return (
    <div className="admin">
      <AdminSidebar />
      <main>
        <AdminNavigation />
        <div className="content">
          <div className="top-head">
            <div className="left">
              <h2>Dashboard</h2>
              <span>Welcome back to Admin</span>
            </div>
            <button onClick={() => setAddSellerDisplay(true)}>
              <HiOutlinePlusSmall /> Add Seller
            </button>
          </div>
          <div className="summaries">
            {salesGrowthLoading ? (
              <Loader />
            ) : (
              <div>
                <span className="top">Total Sales</span>
                <h2>${formatToNumber(parseFloat(salesGrowth.currentSales))}</h2>
                <Badge
                  type={salesGrowth.percentageChange > 0 ? "success" : "danger"}
                  text={`${salesGrowth.percentageChange}%`}
                />
              </div>
            )}
            {orderGrowthLoading ? (
              <Loader />
            ) : (
              <div>
                <span className="top">Total Orders</span>
                <h2>{orderGrowth.currentOrders}</h2>
                <Badge
                  type={orderGrowth.percentageChange > 0 ? "success" : "danger"}
                  text={`${orderGrowth.percentageChange}%`}
                />
              </div>
            )}
            {customerGrowthLoading ? (
              <Loader />
            ) : (
              <div>
                <span className="top">Total Customers</span>
                <h2>{customerGrowth.currentCustomers}</h2>
                <Badge
                  type={
                    customerGrowth.percentageChange > 0 ? "success" : "danger"
                  }
                  text={`${customerGrowth.percentageChange}%`}
                />
              </div>
            )}

            {orderGrowthLoading ? (
              <Loader />
            ) : (
              <div>
                <span className="top">Total Vendors</span>
                <h2>{retailerGrowth.currentRetailers}</h2>
                <Badge
                  type={
                    retailerGrowth.percentageChange > 0 ? "success" : "danger"
                  }
                  text={`${retailerGrowth.percentageChange}%`}
                />
              </div>
            )}
          </div>
          <div className="overview">
            <div className={`large`}>
              <header className={`border`}>
                <div>
                  <RiStarSmileLine />
                  <h4>Most Sold Product</h4>
                </div>
                <button onClick={() => router.push("/admin/inventory")}>
                  See All
                </button>
              </header>
              <div className="products">
                {mostSellingProductsLoading && <Loader />}
                {!mostSellingProductsLoading && mostSellingProducts.length > 0
                  ? (() => {
                      const topSellingProducts = chunkArray(
                        mostSellingProducts,
                        {
                          chunkSize: 3,
                          numChunks: 2,
                        }
                      );
                      console.log(topSellingProducts);
                      return (
                        <>
                          {topSellingProducts &&
                          topSellingProducts.length > 0 ? (
                            <>
                              <div className="procont">
                                {topSellingProducts[0]?.map((product) => (
                                  <div key={product.id}>
                                    <div>
                                      <img
                                        src={
                                          product.product_variants[0]?.images
                                            ?.main_image || "/placeholder.png"
                                        }
                                        alt={product.name}
                                      />
                                      <div>
                                        <h5>{trimString(product.name, 40)}</h5>
                                        <span>{product.brand}</span>
                                      </div>
                                    </div>
                                    <span>
                                      ${formatToNumber(product.total_sales)}{" "}
                                      Sales
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <div className="divide"></div>
                              <div className="procont">
                                {topSellingProducts[1]?.map((product) => (
                                  <div key={product.id}>
                                    <div>
                                      <img
                                        src={
                                          product.product_variants[0]?.images
                                            ?.main_image || "/placeholder.png"
                                        }
                                        alt={product.name}
                                      />
                                      <div>
                                        <h5>{trimString(product.name, 60)}</h5>
                                        <span>{product.brand}</span>
                                      </div>
                                    </div>
                                    <span>
                                      ${formatToNumber(product.total_sales)}{" "}
                                      Sales
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div>No products available</div>
                          )}
                        </>
                      );
                    })()
                  : null}
              </div>
            </div>
            <div className={`small`}>
              <header>
                <div>
                  <BsFileEarmarkBarGraph />
                  <h4>Sales Overview</h4>
                </div>

                <CustomSelect
                  style={{ minWidth: "auto" }}
                  options={years.map((year) => {
                    return { value: year, label: year };
                  })}
                  value={selectedYear}
                  onChange={setSelectedYear}
                  placeholder="Year"
                  searchable={false}
                />
              </header>
              <div className="categories">
                {salesOverview.map((item, index) => {
                  const color = shades[index];
                  return (
                    <BulletText
                      key={item.category_name}
                      text={item.category_name}
                      pointColor={color.dark}
                    />
                  );
                })}
              </div>
              <div className="cat-details">
                {salesOverview.map((item, index) => {
                  const color = shades[index];
                  return (
                    <div key={item.category_name}>
                      <span style={{ backgroundColor: color.light }}>
                        <RiArrowRightUpFill style={{ color: color.dark }} />
                      </span>
                      <div>
                        <h6>{item.category_name.toUpperCase()}</h6>
                        <div>
                          <span className="amount">
                            ${formatToNumber(parseFloat(item.total_sales))}
                          </span>
                          {/* <Badge
                            type={
                              item.percentageChange > 0 ? "success" : "danger"
                            }
                            text={`${item.percentageChange}%`}
                          /> */}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="overview">
            <div className={`large`}>
              <header className={`border`}>
                <div>
                  <RiStore2Line />
                  <h4>New Sellers</h4>
                </div>
                <button onClick={() => router.push("/admin/sellers-list")}>
                  See All
                </button>
              </header>
              {sellersLoading ? (
                <Loader />
              ) : (
                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <span>Seller Name</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("name")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Category</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("category")}
                          />
                        </div>
                      </th>

                      <th>
                        <div className="theader">
                          <span>Date</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("date")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Status</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("status")}
                          />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {sellers.length > 0 ? (
                      sellers.map((seller) => {
                        const dateTime = seller.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={seller.id}>
                            <td width={"300px"}>
                              <div className="card-one">
                                <img
                                  src={
                                    seller.avatar
                                      ? seller.avatar
                                      : "/images/illustrations/avatar.png"
                                  }
                                />
                                <div>
                                  <h4>{trimString(seller.name, 60)}</h4>
                                  <span>{seller.email}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              {seller.category === "SR" && (
                                <BulletWithBg
                                  pointColor="rgba(51, 92, 255, 1)"
                                  bgColor="rgba(235, 241, 255, 1)"
                                  text={seller.category}
                                  bRadius="6px"
                                />
                              )}
                              {seller.category === "API" && (
                                <BulletWithBg
                                  pointColor="rgba(125, 82, 244, 1)"
                                  bgColor="rgba(239, 235, 255, 1)"
                                  text={seller.category}
                                  bRadius="6px"
                                />
                              )}
                            </td>

                            <td>{formatDate(date)}</td>
                            <td>
                              {seller.verification_status === "unverified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.verification_status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {seller.verification_status === "verified" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(
                                    seller.verification_status
                                  )}
                                  type="success"
                                  color="rgba(31, 193, 107, 1)"
                                  bRadius="6px"
                                  icon={
                                    <RiCheckboxCircleFill
                                      style={{ fontSize: "16px" }}
                                    />
                                  }
                                />
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8">No products found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
            <div className={`small`}>
              <header className={`border`}>
                <div>
                  <PiCubeLight />
                  <h4>Inventory</h4>
                </div>
                <button onClick={() => router.push("/admin/inventory")}>
                  See All
                </button>
              </header>
              <div className="invent-overview">
                {products.length === 0 && !productsLoading ? (
                  <div>No products found</div>
                ) : (
                  products.map((product) => (
                    <div key={product.id}>
                      <img
                        src={product.product_variants[0].images.main_image}
                      />
                      <div>
                        <Link className="heading" href="/inventory/hoodie">
                          {trimString(product.name, 60)}
                        </Link>
                        <Link
                          className="subheading"
                          href="/admin/inventory/hoodie"
                        >
                          {product.brand}
                        </Link>
                        <div>
                          <div>
                            <PiIntersectThreeLight />
                            <span>{product.available_colors} Colors</span>
                          </div>
                          <TbPointFilled />
                          <div>
                            <PiCubeLight />
                            <span>{product.available_stocks}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
          <div className="overview">
            <div className={`large`}>
              <header>
                <div>
                  <RiStore2Line />
                  <h4>New Users</h4>
                </div>
                <button onClick={() => router.push("/admin/user-management")}>
                  See All
                </button>
              </header>
              {usersLoading ? (
                <Loader />
              ) : (
                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <span>User ID</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("id")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Name</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("name")}
                          />
                        </div>
                      </th>

                      <th>
                        <div className="theader">
                          <span>Date</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("date")}
                          />
                        </div>
                      </th>

                      <th>
                        <div className="theader">
                          <span>Status</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("status")}
                          />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((user) => {
                        const dateTime = user.created_at.split(" ");
                        const date = dateTime[0];
                        return (
                          <tr key={user.id}>
                            <td>
                              <div className="t-checkbox">
                                <span>{user.id}</span>
                              </div>
                            </td>
                            <td width={"300px"}>
                              <div className="card-one">
                                <img
                                  src={
                                    user.avatar
                                      ? user.avatar
                                      : "/images/illustrations/avatar.png"
                                  }
                                />
                                <div>
                                  <h4>{user.name}</h4>
                                  <span>{user.email}</span>
                                </div>
                              </div>
                            </td>

                            <td>{formatDate(date)}</td>

                            <td>
                              {user.status === "active" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
                                  type="success"
                                  color="rgba(31, 193, 107, 1)"
                                  bRadius="6px"
                                  icon={
                                    <RiCheckboxCircleFill
                                      style={{ fontSize: "16px" }}
                                    />
                                  }
                                />
                              )}
                              {user.status === "pending" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(user.status)}
                                  type="warning"
                                  color="rgba(255, 132, 71, 1)"
                                  bRadius="6px"
                                  icon={
                                    <IoWarning style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="8">No products found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
            <div className={`small`}>
              <header className="border">
                <div>
                  <BsJournalText />
                  <h4>Orders</h4>
                </div>
                <button>See All</button>
              </header>
              <div className="orders-overview">
                {orders.length === 0 && !ordersLoading ? (
                  <div>No orders found</div>
                ) : (
                  orders.map((order) => {
                    const dateTime = order.created_at.split(" ");
                    const date = dateTime[0];
                    const time = dateTime[1];

                    return (
                      <div
                        className={`${
                          order.order_status === "paid" ? "completed" : ""
                        } `}
                        key={order.id}
                      >
                        {order.order_status === "paid" ? (
                          <RiCheckboxCircleFill />
                        ) : (
                          <FaRegCircle />
                        )}
                        <div>
                          <div className="header">
                            <h4>Order #{order.id}</h4>
                            <TbPointFilled />
                            <span>{order.user_email}</span>
                          </div>
                          <div className="info">
                            <div>
                              <TbHanger /> <span>{order.pieces} Pieces</span>
                            </div>
                            <TbPointFilled />
                            <div>
                              <GoClock /> <span>{convertTime(time)}</span>
                            </div>
                            <TbPointFilled />
                            <div>
                              <CiCalendar /> <span>{formatDate(date)}</span>
                            </div>
                          </div>
                          <div className="statuses">
                            <Badge
                              type={
                                order.payment_status === "successful"
                                  ? "success"
                                  : order.payment_status === "pending"
                                  ? "warning"
                                  : "danger"
                              }
                              text={`${cleanAndFormat(order.payment_status)}`}
                            />
                            <Badge
                              type={
                                order.order_status === "paid"
                                  ? "sky"
                                  : order.order_status === "pending"
                                  ? "warning"
                                  : order.order_status === "delivered"
                                  ? "success"
                                  : order.order_status === "shipped"
                                  ? "success"
                                  : "danger"
                              }
                              text={`${cleanAndFormat(order.order_status)}`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      {addSellerDisplay && (
        <AddSeller onClose={() => setAddSellerDisplay(false)} />
      )}
    </div>
  );
};

export default Dashboard;
