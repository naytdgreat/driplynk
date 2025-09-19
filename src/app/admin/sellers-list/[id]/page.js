"use client";
import Link from "next/link";
import "../../../../styles/admin.css";
import { PiCalendarBlank, PiCubeLight } from "react-icons/pi";

import { RiCheckboxCircleFill } from "react-icons/ri";
import { PiUsersThree } from "react-icons/pi";
import { CgLock, CgNotes } from "react-icons/cg";
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { RiStarSmileLine } from "react-icons/ri";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { use, useEffect, useState } from "react";
import Badge from "../../../../../components/ui/common/badge";
import BulletText from "../../../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";

import { RiExpandUpDownLine } from "react-icons/ri";
import BulletWithBg from "../../../../../components/ui/common/bulletWithBg";
import BadgeWithIcon from "../../../../../components/ui/common/badgeWithIcon";
import { PiIntersectThreeLight } from "react-icons/pi";
import { TbPointFilled } from "react-icons/tb";
import { BsJournalText } from "react-icons/bs";
import { FaRegCircle } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import { TbHanger } from "react-icons/tb";
import AdminNavigation from "../../../../../components/admin/navigation/adminNavigation";
import Progress from "../../../../../components/ui/common/progress";
import { SlOptionsVertical } from "react-icons/sl";
import TableOptions from "../../../../../components/admin/tableOptions";
import SelectOne from "../../../../../components/ui/forms/select";
import CustomSelect from "../../../../../components/ui/forms/select";
import Input from "../../../../../components/ui/forms/input";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import api from "@/api/api";
import { current } from "@reduxjs/toolkit";
import { ca } from "date-fns/locale";
import {
  cleanAndFormat,
  formatToNumber,
  getStockLevel,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../../components/admin/pagination";
import AdminSidebar from "../../../../../components/admin/sidebar/sidebar";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { BsArrowLeft } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { HiCheckBadge } from "react-icons/hi2";
import { RiUser6Line } from "react-icons/ri";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FaBarcode } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../../../../../components/ui/common/backdrop";
import { useAuth } from "@/hooks/useAuth";
import Loader from "../../../../../components/ui/loader";

async function getCategories() {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/api/categories`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

const SellerProfilePage = ({ params }) => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const { id } = use(params);
  const { toasts, addToast, removeToast } = useToast();
  const sellerId = id;

  const [loading, setLoading] = useState(false);
  const [sellerLoading, setSellerLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [seller, setSeller] = useState(null);
  const [pagination, setPagination] = useState({});
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectAction, setSelectAction] = useState(null);

  const fetchCategories = async () => {
    try {
      setCategoryLoading(true);
      const categories = await getCategories();
      setCategories(categories?.data?.categories || []);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setCategoryLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/products", {
        params: {
          page: currentPage,
        },
      });
      const retrievedData = response?.data?.data || [];
      setProducts(retrievedData.products);
      const paginationData = {
        currentPage: retrievedData.pagination.current_page,
        total: retrievedData.pagination.total,
        hasNext: retrievedData.pagination.has_next,
        hasPrev: retrievedData.pagination.has_prev,
        perPage: retrievedData.pagination.per_page,
        offset: retrievedData.pagination.offset,
        lastPage: retrievedData.pagination.last_page,
        totalPages: retrievedData.pagination.total_pages,
      };
      setPagination(paginationData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);

  const fetchSeller = async () => {
    try {
      setSellerLoading(true);
      const response = await api.get(`/dashboard/seller/${sellerId}`, {});
      const retrievedData = response?.data?.data || [];
      setSeller(retrievedData);
      setSocials(retrievedData.socials || []);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setSellerLoading(false);
    }
  };

  useEffect(() => {
    fetchSeller();
  }, []);

  console.log(seller);

  const [showSuspendModal, setShowSuspendModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const suspendSeller = async () => {
    try {
      const data = { seller_ids: [sellerId], status: "suspended" };
      const response = await api.patch(`/dashboard/seller-status`, {
        data: data,
      });

      if (response.data.statusCode === 200) {
        addToast("Seller deleted", { type: "success" });
        setTimeout(() => {
          setShowSuspendModal(false);
          fetchSeller();
        }, 1000);
        return true;
      }
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  const deleteSeller = async () => {
    try {
      const data = { seller_ids: [sellerId], status: "deleted" };
      const response = await api.patch(`/dashboard/seller-status`, {
        data: data,
      });

      if (response.data.statusCode === 200) {
        addToast("Seller deleted", { type: "success" });
        setTimeout(() => {
          setShowDeleteModal(false);
          fetchSeller();
        }, 1000);
        return true;
      }
    } catch (error) {
      console.log(error);
      // addToast(error.response.data.message, {
      //   type: "error",
      // });
    }
  };

  useEffect(() => {
    if (selectAction === "delete") {
      //showDeletePrompt
      setShowDeleteModal(true);
    } else if (selectAction === "suspend") {
      //showSuspendPrompt
      setShowSuspendModal(true);
    }
  }, [selectAction]);

  const verifySeller = async () => {
    try {
      const data = { user_ids: [parseInt(sellerId)], status: "verified" };
      const response = await api.patch(
        `/dashboard/sellers-verification-status`,
        data
      );
      if (response.data.data.statusCode === 200) {
        addToast("Seller Verified", { type: "success" });
        return true;
      }
    } catch (error) {
      //console.log(error);
      addToast(error.message, {
        type: "error",
      });
    }
  };

  const handleSort = () => {
    console.log("Sorting...");
  };
  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };
  const [selectedValue, setSelectedValue] = useState("");

  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [showDateRangeCalendar, setShowDateRangeCalendar] = useState(false);

  const handleDateRangeChange = (item) => {
    setState([item.selection]);
  };

  const toggleDateRangeCalendar = () => {
    setShowDateRangeCalendar(!showDateRangeCalendar);
  };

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
          <>
            <div className="top-head">
              <div className="left">
                <span>
                  <BsArrowLeft
                    style={{ cursor: "pointer" }}
                    onClick={() => router.push("/admin/sellers-list")}
                  />
                  Back to Seller List
                </span>
                <h2>Seller Profile</h2>
              </div>
              <div className="right">
                <CustomSelect
                  options={[
                    { value: "reject", label: "Reject Seller" },
                    { value: "suspend", label: "Suspend Seller" },
                    { value: "delete", label: "Delete Seller" },
                  ]}
                  value={selectAction}
                  onChange={setSelectAction}
                  placeholder="Actions"
                  searchable={false}
                />
                <button className="primary" onClick={() => verifySeller()}>
                  <HiCheckBadge /> Verify Seller
                </button>
              </div>
            </div>
            {sellerLoading ? (
              <Loader />
            ) : seller ? (
              <div className="seller-profile">
                <h3>General Information</h3>
                <div>
                  <div className="badge-verify">
                    <header>
                      <RiStarSmileLine />
                      <h4>Verification Status</h4>
                    </header>
                    {seller.verification_status === "verified" && (
                      <div className="verified">
                        {/* <h4>{seller.name}</h4> */}
                        <span>Verified</span>
                        <div className="badge-container">
                          <img
                            className="verified-badge"
                            src="/images/illustrations/verified-badge.png"
                          />
                          <div>
                            <span>
                              <img
                                className="retailer-logo"
                                src={
                                  seller.avatar
                                    ? seller.avatar
                                    : "/images/illustrations/nike-logo.png"
                                }
                              />
                            </span>
                          </div>
                        </div>
                        <div className="socials">
                          <FaInstagramSquare />
                          <FaTiktok />
                          <FaXTwitter />
                          <FaYoutube />
                        </div>
                      </div>
                    )}
                    {seller.verification_status !== "verified" && (
                      <div className="unverified">
                        <img src="/images/illustrations/unverified.png" />
                        <span>Verify brand</span>
                      </div>
                    )}
                  </div>
                  <div className="details">
                    <header>
                      <img
                        src="/images/illustrations/nike-logo.png"
                        alt="seller logo"
                      />
                      <div>
                        <h3>Nike</h3>
                        <BulletWithBg
                          bRadius={"4px"}
                          pointColor={"rgba(51, 92, 255, 1)"}
                          bgColor={"rgba(235, 241, 255, 1)"}
                          text={"Self-Registered (SR)"}
                        />
                      </div>
                    </header>
                    <div className="saved-info">
                      <div>
                        <label>Name</label>
                        <div>
                          <RiUser6Line />
                          <span>{seller.name}</span>
                        </div>
                      </div>
                      <div>
                        <label>Email</label>
                        <div>
                          <HiOutlineEnvelope />
                          <span>{seller.email}</span>
                        </div>
                      </div>
                      <div>
                        <label>KVK Code</label>
                        <div>
                          <FaBarcode />
                          <span>{seller.kvk_number}</span>
                        </div>
                      </div>
                      <div>
                        <label>Instagram</label>
                        <div>
                          <span className="link">https://</span>
                          <span>www.instagram.com/nike/</span>
                        </div>
                      </div>
                      <div>
                        <label>Tiktok</label>
                        <div>
                          <span className="link">https://</span>
                          <span>www.tiktok.com/nike/</span>
                        </div>
                      </div>
                      <div>
                        <label>X</label>
                        <div>
                          <span className="link">https://</span>
                          <span>www.x.com/nike/</span>
                        </div>
                      </div>
                      <div>
                        <label>Youtube</label>
                        <div>
                          <span className="link">https://</span>
                          <span>www.youtube.com/nike/</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>Seller not found</div>
            )}

            <div className="overview">
              <div style={{ border: "none", padding: "0" }} className={`full`}>
                <div className="invent-filters">
                  <div className="table-filters">
                    <form>
                      <Input
                        margin="0 0 0 0"
                        inputThumbnail="/images/icons/search.svg"
                        placeholder="Search..."
                      />
                    </form>

                    {!categoryLoading && categories.length > 0 && (
                      <CustomSelect
                        options={categories.map((category) => ({
                          value: category.name,
                          label: category.name,
                        }))}
                        value={selectedValue}
                        onChange={setSelectedValue}
                        placeholder="category"
                        searchable={false}
                      />
                    )}
                    <CustomSelect
                      options={[
                        { value: "all", label: "All levels" },
                        { value: "low", label: "Low" },
                        { value: "limited", label: "Limited" },
                        { value: "high", label: "High" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Stock Level"
                      searchable={false}
                    />
                    <div className="date-range-container">
                      <button
                        className="date-range-button"
                        onClick={toggleDateRangeCalendar}
                      >
                        {`${format(
                          state[0].startDate,
                          "MMM dd, yyyy"
                        )} - ${format(state[0].endDate, "MMM dd, yyyy")}`}
                        <CiCalendar />
                      </button>
                      {showDateRangeCalendar && (
                        <div className="date-range-calendar">
                          <DateRange
                            editableDateInputs={true}
                            onChange={handleDateRangeChange}
                            moveRangeOnFirstSelection={false}
                            ranges={state}
                          />
                        </div>
                      )}
                    </div>

                    <CustomSelect
                      options={[
                        { value: "all", label: "All Statuses" },
                        { value: "live", label: "Live" },
                        { value: "pending", label: "Pending" },
                        { value: "inactive", label: "Inactive" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Status"
                      searchable={false}
                    />
                  </div>
                  <div>
                    <CustomSelect
                      options={[
                        { value: "select", label: "select" },
                        { value: "select-all", label: "Select All" },
                      ]}
                      value={selectedValue}
                      onChange={setSelectedValue}
                      placeholder="Actions"
                      searchable={false}
                    />
                  </div>
                </div>

                <table className="admintable">
                  <thead>
                    <tr>
                      <td></td>
                      <th>
                        <div className="theader">
                          <span>Product Name</span>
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
                          <span>Date & Time</span>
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
                      <th>
                        <div className="theader">
                          <span>Unit Price</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("price")}
                          />
                        </div>
                      </th>
                      <th>
                        <div className="theader">
                          <span>Stock Level</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("stock")}
                          />
                        </div>
                      </th>
                      <td></td>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="8">
                          <Loader />
                        </td>
                      </tr>
                    ) : products.length > 0 ? (
                      products.map((product) => {
                        const categoryIndex = categories.findIndex(
                          (category) => category.name === product.category_name
                        );
                        const shade =
                          categoryIndex !== -1
                            ? shades[categoryIndex % shades.length]
                            : {
                                dark: "rgba(0, 0, 0, 1)",
                                light: "rgba(255, 255, 255, 1)",
                              };

                        const stockPercentage =
                          (product.available_stocks / product.total_stock) *
                          100;
                        const progressColor = () => {
                          //this is for progress
                          if (stockPercentage === 0) {
                            return "rgba(251, 55, 72, 1)"; // Red for out of stock
                          } else if (stockPercentage <= 20) {
                            return "rgba(255, 132, 71, 1)"; // Coral for low stock
                          } else if (stockPercentage <= 39) {
                            return "rgba(247,227,121, 1)"; // Orange for limited stock
                          } else if (stockPercentage <= 69) {
                            return "rgba(187, 219, 68, 1)"; // Green for medium stock
                          } else {
                            return "rgba(31, 193, 107, 1)"; // Blue for high stock
                          }
                        };

                        const productImg = product.product_variants[0].images
                          .main_image
                          ? product.product_variants[0].images.main_image
                          : "/images/illustrations/avatar.png";

                        return (
                          <tr key={product.id}>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td width={"300px"}>
                              <div className="card-two">
                                <img src={productImg} />
                                <div>
                                  <h4>{trimString(product.name, 60)}</h4>
                                  <span>{product.code}</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <BulletWithBg
                                pointColor={shade.dark}
                                bgColor={shade.light}
                                text={product.category_name || "Uncategorized"}
                                bRadius="6px"
                              />
                            </td>
                            <td>{product.date || "12 Sept, 2025 09:00AM"}</td>
                            <td>
                              {product.status === "out_of_stock" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(product.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <MdError style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {product.status === "live" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(product.status)}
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
                            <td>
                              <span>${formatToNumber(product.price)}</span>
                            </td>
                            <td>
                              <div className="stock-level">
                                <span>
                                  {product.available_stocks}/
                                  {product.total_stock}
                                </span>
                                <span>
                                  {getStockLevel(
                                    product.available_stocks,
                                    product.total_stock
                                  )}
                                </span>
                              </div>
                              <Progress
                                progressBg="rgba(225, 228, 234, 1)"
                                progressColor={progressColor()}
                                width={stockPercentage}
                              />
                            </td>
                            <td>
                              <TableOptions productId={product.id} />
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

                <Pagination
                  data={pagination}
                  onPageChange={(newPage) => {
                    setCurrentPage(newPage);
                  }}
                />
              </div>
            </div>
          </>
        </div>
      </main>
      {showSuspendModal && (
        <div className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>Suspend Seller</h4>
                <span>Are you sure you want to suspend seller?</span>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowSuspendModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={() => suspendSeller()}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>Delete Seller</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete seller?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={() => deleteSeller()}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SellerProfilePage;
