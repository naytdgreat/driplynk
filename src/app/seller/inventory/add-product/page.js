"use client";
import Link from "next/link";
import "../../../../styles/admin.css";
import "../../../../styles/login.css";
import { PiCalendarBlank, PiCubeLight } from "react-icons/pi";
import {
  BiCheckCircle,
  BiExpandVertical,
  BiFontSize,
  BiPlusCircle,
} from "react-icons/bi";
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
import { HiOutlinePlusSmall } from "react-icons/hi2";
import { RiStarSmileLine } from "react-icons/ri";
import { BsFileEarmarkBarGraph } from "react-icons/bs";
import { use, useEffect, useState } from "react";
import Badge from "../../../../../components/ui/common/badge";
import BulletText from "../../../../../components/ui/common/bullets";
import { RiArrowRightUpFill } from "react-icons/ri";
import { RiArrowLeftDownFill } from "react-icons/ri";
import { RiStore2Line } from "react-icons/ri";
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
  formatDate,
  formatToNumber,
  getStockLevel,
  sortResult,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../../components/admin/pagination";
import AdminSidebar from "../../../../../components/admin/sidebar/sidebar";
import { HiInformationCircle } from "react-icons/hi2";
import { IoClose, IoRemoveCircleOutline, IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import OrderInfoSide from "../../../../../components/admin/orderInfoSide";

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
import { RiUserForbidLine } from "react-icons/ri";
import { RiDeleteBinLine } from "react-icons/ri";
import Backdrop from "../../../../../components/ui/common/backdrop";
import { Toast, useToast } from "@/hooks/toast";
import { useForm } from "react-hook-form";
import { RxCross2 } from "react-icons/rx";
import { useAuth } from "@/hooks/useAuth";
import SellerNavigation from "../../../../../components/seller/navigation/sellerNavigation";
import SellerSidebar from "../../../../../components/seller/sidebar/sidebar";
import InputTwo from "../../../../../components/ui/forms/inputTwo";
import Textarea from "../../../../../components/ui/forms/textarea";
import RadioWithLabel from "../../../../../components/ui/forms/radioWithLabel";
import RadioLabeled from "../../../../../components/ui/forms/radioLabeled";
import { LuDelete } from "react-icons/lu";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

async function getCategories() {
  try {
    const response = await fetch(
      "https://driplynkapi.coderigi.co/v1" + `/api/subcategories`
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

const OrdersPage = ({ params }) => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);
  const { toasts, addToast, removeToast } = useToast();
  const { id } = use(params);
  const userId = parseInt(id);

  const [catLoading, setCatLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      setCatLoading(true);
      const data = await getCategories(); // Removed the undefined params parameter
      const fetchedCategories = data?.data?.subcategories;
      setCategories(fetchedCategories);
    } catch (err) {
      console.log(err);
    } finally {
      setCatLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategorySelect = (id) => {
    setSelectedCategory(id);
    const category = categories.find((cat) => cat.id === id);
    if (category) {
      setSubCategories(category.subcategories || []);
    } else {
      setSubCategories([]);
    }
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showUserSuspend, setShowUserSuspend] = useState(false);
  const suspendSeller = async () => {
    try {
      const data = { user_ids: [userId], status: "suspended" };
      const response = await api.patch(`/dashboard/user-status`, {
        data: data,
      });

      if (response.data.statusCode === 200) {
        addToast("User deleted", { type: "success" });
        setTimeout(() => {
          setShowUserSuspend(false);
          fetchUserDetails();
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
      const data = { user_ids: [userId], status: "deleted" };
      const response = await api.patch(`/dashboard/user-status`, {
        data: data,
      });

      if (response.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setTimeout(() => {
          setShowDeleteModal(false);
          fetchUserDetails();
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

  ///new section
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const [queryParams, setQueryParams] = useState({
    page: 1,
  });

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/dashboard/user-orders/${userId}`, {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      setOrders(
        order
          ? sortResult(retrievedData.orders, sortBy, order)
          : retrievedData.orders
      );

      const paginationData = {
        currentPage: retrievedData.pagination.current_page,
        total: retrievedData.pagination.total,
        hasNext: retrievedData.pagination.has_next,
        hasPrev: retrievedData.pagination.has_prev,
        perPage: retrievedData.pagination.per_page,
        offset: retrievedData.pagination.offset,
        totalPages: retrievedData.pagination.total_pages,
      };
      setPagination(paginationData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      if (error.response.data.statusCode === 404) {
        setOrders([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [queryParams]);

  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
    defaultValues: { gender: "unisex", apply_discount: "false" },
  });

  const handleSearch = (data) => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      search: data.search,
    }));
  };

  const [range, setRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);

  const [showDateRangeCalendar, setShowDateRangeCalendar] = useState(false);
  const handleDateRangeChange = (item) => {
    setRange([item.selection]);
  };

  const toggleDateRangeCalendar = () => {
    setShowDateRangeCalendar(!showDateRangeCalendar);
  };

  const resetDateRange = () => {
    setRange([
      {
        startDate: null,
        endDate: null,
        key: "selection",
      },
    ]);
    // Also update query params if needed
    setQueryParams((prevParams) => ({
      ...prevParams,
      date_from: null,
      date_to: null,
    }));
  };

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [orderInfoDisplay, setOrderInfoDisplay] = useState(false);
  const handleOrderInfoDisplay = (orderId) => {
    setSelectedOrderId(orderId);
    setOrderInfoDisplay(true);
  };
  const [selectedStatus, setSelectedStatus] = useState(null);

  //end of this section action
  const [variantCount, setVariantCount] = useState(1);
  const [variants, setVariants] = useState([
    {
      color: "blue",
      style: "vogue",
      stock_level: 0,
      images: {
        main_image: {
          file: null,
          preview: "/images/illustrations/sample-photo.png",
        },
        side_images: [
          {
            file: null,
            preview: "/images/illustrations/sample-photo-female.png",
          },
        ],
      },
      available_sizes: ["S", "XL"],
      status: "live",
    },
  ]);
  const handleVariantCount = (type) => {
    if (type === "inc") {
      setVariantCount(variantCount + 1);
      //add new variant
      setVariants([
        ...variants,
        {
          color: "",
          style: "",
          stock_level: 0,
          images: { main_image: { file: null, preview: "" }, side_images: [] },
          available_sizes: [],
          status: "live",
        },
      ]);
    } else {
      if (variantCount > 1) {
        setVariantCount(variantCount - 1);
        //remove last variant
        setVariants(variants.slice(0, -1));
      }
    }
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

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const removePhoto = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
  };

  const onFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      addToast("Only JPG, PNG, and PDF files are allowed", {
        type: "error",
        heading: "File type not allowed",
      });
      return;
    }

    const maxSize = 40 * 1024 * 1024;
    if (file.size > maxSize) {
      addToast("File size exceeds 40MB limit", {
        type: "error",
        heading: "File Too Big",
      });
      return;
    }

    if (file.type.includes("image")) {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        if (img.width > 400 || img.height > 800) {
          addToast(
            `Image resolution (${img.width}x${img.height}) exceeds maximum allowed (800x400)`,
            {
              type: "error",
              heading: "Maximum Resolution Exceeded",
            }
          );
          return;
        } else {
          setSelectedFile(file);
          setPreviewUrl(objectUrl);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        addToast("Error loading image to check dimensions", {
          type: "error",
          heading: "Loading Error",
        });
      };

      img.src = objectUrl;
    } else {
      setSelectedFile(file);
      console.log("PDF added to FormData:", file.name);
    }
  };
  const [currentVariant, setCurrentVariant] = useState(0);
  const handleVariantSelect = (index) => {
    console.log(index);
    setCurrentVariant(index);
  };

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
        <div className="content">
          <div className="top-head">
            <div className="left">
              <span>
                <BsArrowLeft
                  style={{ cursor: "pointer" }}
                  onClick={() => router.push("/seller/inventory")}
                />
                Back to Inventory
              </span>
              <h2>Add Product</h2>
            </div>
            <div className="right">
              <button
                onClick={() => setShowDeleteModal(true)}
                className="danger-light"
              >
                <RiDeleteBinLine /> Delete Product
              </button>
              <button
                className="default"
                onClick={() => setShowUserSuspend(true)}
              >
                <BiCheckCircle /> Save Product
              </button>
            </div>
          </div>
          <div className="list-categories">
            <div className="cat">
              {catLoading ? (
                "Loading..."
              ) : categories.length > 0 ? (
                categories.map((cat) => (
                  <button
                    key={cat.id}
                    className={cat.id === selectedCategory ? "active" : ""}
                    onClick={() => handleCategorySelect(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))
              ) : (
                <button>No Categories Found</button>
              )}
            </div>
            <div className="sub">
              <CustomSelect
                options={
                  catLoading
                    ? []
                    : subCategories.length > 0
                    ? subCategories.map((sub) => ({
                        value: sub.id,
                        label: sub.name,
                      }))
                    : []
                }
                value={selectedSubCategory}
                onChange={setSelectedSubCategory}
                placeholder="Subcategory"
                searchable={false}
              />
            </div>
          </div>
          <div className="add-product">
            <div className="product-info">
              <div className="general">
                <h4>General Information</h4>
                <InputTwo
                  type="text"
                  name="name"
                  label="Product Name"
                  placeholder="enter product name"
                  errors={errors.name}
                  width="full"
                  {...register("name", {
                    required: "Name field is required",
                  })}
                />
                <Textarea
                  type="text"
                  name="description"
                  label="Product Description"
                  placeholder="enter product description"
                  errors={errors.description}
                  width="full"
                  height="165px"
                  {...register("description", {
                    required: "Product description is required",
                  })}
                />
                <div className="rodeo-group">
                  <label>Product Type</label>
                  <div>
                    <RadioLabeled
                      name="gender"
                      value="men"
                      checked={watch("gender") === "men"}
                      label="Men"
                      {...register("gender", {})}
                    />
                    <RadioLabeled
                      name="gender"
                      value="female"
                      checked={watch("gender") === "female"}
                      label="Female"
                      {...register("gender", {})}
                    />
                    <RadioLabeled
                      name="gender"
                      value="kids"
                      checked={watch("gender") === "kids"}
                      label="Kids"
                      {...register("gender", {})}
                    />
                    <RadioLabeled
                      name="gender"
                      value="unisex"
                      checked={watch("gender") === "unisex"}
                      label="Unisex"
                      {...register("gender", {})}
                    />
                  </div>
                  {errors.gender && (
                    <span className="error">{errors.gender}</span>
                  )}
                </div>
                <div className="inc-dec">
                  <span onClick={() => handleVariantCount("dec")}>
                    <img src="/images/icons/minus.svg" alt="Decrease" />
                  </span>
                  <span>{variantCount}</span>
                  <span onClick={() => handleVariantCount("inc")}>
                    <img src="/images/icons/add.svg" alt="Increase" />
                  </span>
                </div>
              </div>
              <div className="pricing">
                <h4>Pricing & Stock</h4>
                <InputTwo
                  type="text"
                  name="price"
                  label="Product Price"
                  placeholder="$0.00"
                  errors={errors.price}
                  width="half"
                  {...register("price", {
                    required: "Price field is required",
                  })}
                />
                <InputTwo
                  type="text"
                  name="total_stock"
                  label="Total Stock Level"
                  placeholder="0"
                  errors={errors.total_stock}
                  width="half"
                  {...register("total_stock", {
                    required: "Total stock field is required",
                  })}
                />
                <InputTwo
                  type="text"
                  name="discount"
                  label="Discount"
                  placeholder="0%"
                  errors={errors.discount}
                  width="half"
                  {...register("discount", {
                    required: "Discount field is required",
                  })}
                />
                <div className="rodeo-group half">
                  <label style={{ marginBottom: "15px" }}>Apply Discount</label>
                  <div>
                    <RadioLabeled
                      name="apply_discount"
                      value="true"
                      checked={watch("apply_discount") === "true"}
                      label="Yes"
                      {...register("apply_discount", {})}
                    />
                    <RadioLabeled
                      name="apply_discount"
                      value="false"
                      checked={watch("apply_discount") === "false"}
                      label="No"
                      {...register("apply_discount", {})}
                    />
                  </div>
                  {errors.apply_discount && (
                    <span className="error">{errors.apply_discount}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="variante">
              {variants.length > 0 ? (
                variants.map((variant, index) => {
                  return (
                    <div
                      style={{
                        display: currentVariant !== index ? "none" : "",
                      }}
                      key={index}
                    >
                      <header>
                        <h4>Colors & Images</h4>
                        <span>
                          <RiDeleteBinLine />
                        </span>
                      </header>
                      <InputTwo
                        type="text"
                        name="color"
                        label={`Color ${index + 1}`}
                        placeholder="enter color"
                        errors={errors.color}
                        value={variant.color}
                        width="full"
                        {...register("color", {
                          required: "Color field is required",
                        })}
                      />
                      <InputTwo
                        type="text"
                        name="style"
                        label={`Style ${index + 1}`}
                        placeholder="enter style"
                        errors={errors.style}
                        value={variant.style}
                        width="full"
                        {...register("style", {
                          required: "Style field is required",
                        })}
                      />
                      <InputTwo
                        type="text"
                        name="stock_level"
                        label="Stock Level"
                        placeholder="enter stock level"
                        errors={errors.stock_level}
                        value={variant.stock_level}
                        width="full"
                        {...register("stock_level", {
                          required: "Stock Level field is required",
                        })}
                      />

                      <div className="sizes">
                        <div className="sec-header">
                          <div>
                            <strong>Available Sizes</strong>
                          </div>
                          {/* <div>
                          <span>View sample</span>
                        </div> */}
                        </div>
                        <div className="object-sizes">
                          {sampleSizes.map((size) => {
                            const available = variant.available_sizes.includes(
                              size.label
                            )
                              ? true
                              : false;
                            return (
                              <span
                                key={size.label}
                                className={`${available ? "available" : ""}`}
                              >
                                {size.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <div className="main-image">
                        <h4>
                          Product Image
                          <span> (Main Image)</span>
                        </h4>
                        {variant.images.main_image.preview ? (
                          <div className="img-holder">
                            <img
                              src={variant.images.main_image.preview}
                              alt="photo"
                            />
                            <span onClick={removePhoto}>
                              <img src="/images/icons/close.svg" />
                            </span>
                          </div>
                        ) : (
                          <div className="img-insert">
                            <label htmlFor="photo">
                              <img src="/images/illustrations/img-placeholder.png" />
                              <div className="guide">
                                Drop your files here, or <span>browse</span>
                              </div>
                              <span>JPG, PNG, PDF (Max 800x400px - 40mb)</span>
                            </label>
                            <input
                              onChange={onFileSelect}
                              id="photo"
                              name="photo"
                              type="file"
                            />
                          </div>
                        )}
                      </div>
                      <h4 className="hanged">Side Images</h4>
                      <div className="side-images">
                        {variant.images.side_images.length > 0
                          ? variant.images.side_images.map(
                              (side_image, index) => (
                                <div className="image" key={index}>
                                  <div className="select">
                                    <img src={side_image.preview} />
                                    <span onClick={() => removePhoto()}>
                                      <IoClose />
                                    </span>
                                  </div>
                                </div>
                              )
                            )
                          : null}
                        <div className="image">
                          <div className="placeholder">
                            <label htmlFor="side1">
                              <img src="/images/illustrations/img-placeholder.png" />
                            </label>
                            <input
                              type="file"
                              id="side1"
                              name="side1"
                              onChange={onFileSelect}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="rodeo-group">
                        <label>Status</label>
                        <div>
                          <RadioLabeled
                            name="status"
                            value="live"
                            checked={variant.status === "live"}
                            label="live"
                            {...register("status", {})}
                          />
                          <RadioLabeled
                            name="status"
                            value="inactive"
                            checked={variant.status === "inactive"}
                            label="Inactive"
                            {...register("status", {})}
                          />
                          <RadioLabeled
                            name="status"
                            value="draft"
                            checked={variant.status === "draft"}
                            label="Draft"
                            {...register("status", {})}
                          />
                        </div>
                        {errors.status && (
                          <span className="error">{errors.status}</span>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div>No Variant Added</div>
              )}
              <div className="pagination">
                <div>
                  {/* <FiChevronLeft
                    onClick={() => handleVariantSelect(currentVariant - 1)}
                    className={currentVariant === 0 ? "disabled" : ""}
                  /> */}
                  {variants.map((variant, index) => (
                    <span
                      key={index}
                      className={`page-number ${
                        currentVariant === index ? "active" : ""
                      }`}
                      onClick={() => handleVariantSelect(index)}
                    >
                      {index + 1}
                    </span>
                  ))}
                  {/* <FiChevronRight
                    onClick={() => handleVariantSelect(currentVariant + 1)}
                    className={
                      currentVariant >= variants.length - 1 ? "disabled" : ""
                    }
                  /> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {orderInfoDisplay && (
        <OrderInfoSide
          orderId={selectedOrderId}
          onClose={() => setOrderInfoDisplay(false)}
        />
      )}
      {showUserSuspend && (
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
                <h4>Suspend User</h4>
                <span>
                  This is restrict User from being able use core features like
                  the Virtual Try-on, place orders and make payments on orders.
                  Are you sure you want to suspend selected User?
                </span>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowUserSuspend(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={suspendUser}>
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
                <h4>Delete User</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete selected users?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={deleteUser}>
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

export default OrdersPage;
