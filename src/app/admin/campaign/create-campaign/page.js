"use client";
import Link from "next/link";
import "../../../../styles/admin.css";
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
import { IoWarning } from "react-icons/io5";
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
import InputTwo from "../../../../../components/ui/forms/inputTwo";
import Textarea from "../../../../../components/ui/forms/textarea";
import "../../../../styles/login.css";
import { IoIosCheckmarkCircle } from "react-icons/io";
import CustomCategorySelect from "../../../../../components/admin/customCategories";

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

const CreateCampaignPage = ({ params }) => {
  const removePhoto = () => {
    setPreviewUrl(null);
    setSelectedFile(null);
  };
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const onFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      addToast("Only JPG, PNG, and PDF files are allowed", {
        type: "error",
        heading: "File type not allowed",
      });
      return;
    }

    // Check file size (40MB in bytes)
    const maxSize = 40 * 1024 * 1024; // 40MB
    if (file.size > maxSize) {
      addToast("File size exceeds 40MB limit", {
        type: "error",
        heading: "File Too Big",
      });
      return;
    }

    // For images, check resolution
    if (file.type.includes("image")) {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        //URL.revokeObjectURL(objectUrl);

        if (img.width > 800 || img.height > 400) {
          addToast(
            `Image resolution (${img.width}x${img.height}) exceeds maximum allowed (800x400)`,
            {
              type: "error",
              heading: "Maximum Resolution Exceeded",
            }
          );
          return;
        } else {
          //URL.revokeObjectURL(objectUrl);
          // All checks passed - add to FormData
          //const formData = new FormData()

          setSelectedFile(file);
          setPreviewUrl(objectUrl);
          // Here you would typically send the formData to your server
          console.log("File added to FormData:", file.name);
          // Example: axios.post('/upload', formData);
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
      //setPreviewUrl(objectUrl);
    } else {
      // For PDFs (no resolution check needed)
      //const formData = new FormData();
      //formData.append("file", file);
      setSelectedFile(file);
      console.log("PDF added to FormData:", file.name);
      // Example: axios.post('/upload', formData);
    }
  };

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [allCategories, setAllCategories] = useState(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories(); // Removed the undefined params parameter
      const fetchedCategories = data?.data?.subcategories;
      setAllCategories(fetchedCategories);
      setCategories([
        { value: "all", label: "All" }, // First item
        ...fetchedCategories.map((category) => ({
          value: category.id,
          label: "All " + cleanAndFormat(category.name),
        })), // All the fetched categories
        { value: "custom", label: "Custom" }, // Last item
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const [sellers, setSellers] = useState([]);

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/dashboard/sellers", {
        params: {
          page: 1,
          limit: 100,
        },
      });
      const retrievedData = response?.data?.data?.sellers || [];
      setSellers(retrievedData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const { toasts, addToast, removeToast } = useToast();
  const { id } = use(params);
  const userId = id;
  const router = useRouter();

  const [showUserSuspend, setShowUserSuspend] = useState(false);
  const suspendUser = () => {
    console.log("User Suspended");
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const deleteUser = async () => {
    try {
      const response = await api.delete(`/dashboard/userss/${userId}`);
      if (response.data.data.statusCode === 200) {
        addToast("User(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        return true;
      }
    } catch (error) {
      addToast(error.response.data.message, {
        type: "error",
      });
    }
  };

  ///new section

  const [statsLoading, setStatsLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [orderStatistics, setOrderStatistics] = useState({
    totalOrders: 0,
    newOrders: 0,
    deliveredOrders: 0,
    totalCustomers: 0,
    percentage_change: {
      total_orders: 0,
      new_orders: 0,
      delivered_orders: 0,
      total_customers: 0,
    },
  });
  const [queryParams, setQueryParams] = useState({
    page: 1,
  });

  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };

  const {
    register,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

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
  const [customCategoryDisplay, setCustomCategoryDisplay] = useState(false);
  const handleOrderInfoDisplay = (orderId) => {
    setSelectedOrderId(orderId);
    setCustomCategoryDisplay(true);
  };
  const [selectedStatus, setSelectedStatus] = useState(null);

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      status: selectedStatus,
      date_from: range[0]?.startDate
        ? format(range[0].startDate, "yyyy-MM-dd")
        : null,
      date_to: range[0]?.endDate
        ? format(range[0].endDate, "yyyy-MM-dd")
        : null,
    }));
  }, [selectedStatus, range]);

  //end of this section action

  const [gender, setGender] = useState(null);
  const [site, setSite] = useState(null);
  const [notificationType, setNotificationType] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [retailerId, setRetailerId] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState(null);

  useEffect(() => {
    if (selectedCategory === "custom") {
      setCustomCategoryDisplay(true);
    }
  }, [selectedCategory]);

  const realTitle = watch("title");
  const realDescription = watch("description");
  const realCode = watch("code");
  const realDiscount = watch("discount");

  const createCampaign = async (formData) => {
    try {
      setLoading(true);
      const response = await api.post(`/dashboard/campaign`, formData, {
        headers: {
          "Content-Type": "multipart/form-data", // Important for file uploads
        },
      });
      setLoading(false);
      return response.data;
    } catch (error) {
      setLoading(false);
      throw error; // Throw error to be caught in onSubmit
    }
  };

  const [customCategoriesResult, setCustomCategoriesResult] = useState(null);

  // Update the onClose handler to receive the result
  const handleCustomCategoryClose = (result) => {
    setCustomCategoryDisplay(false);
    if (result) {
      setCustomCategoriesResult(result);
    }
  };

  const [steps, setSteps] = useState({
    one: {
      active: false,
      completed: false,
    },
    two: {
      active: false,
      completed: false,
    },
  });

  useEffect(() => {
    const retailerIds = [retailerId];
    if (retailerIds && realTitle && realDescription && selectedFile) {
      //set step two completed
      setSteps((prevSteps) => ({
        ...prevSteps,
        one: { ...prevSteps.one, completed: true },
      }));
    } else {
      setSteps((prevSteps) => ({
        ...prevSteps,
        one: { ...prevSteps.one, completed: false },
      }));
    }

    if (
      realCode &&
      range[0].startDate &&
      range[0].endDate &&
      site &&
      gender &&
      notificationType &&
      (selectedCategory || customCategoriesResult) &&
      realDiscount
    ) {
      //set step two completed
      setSteps((prevSteps) => ({
        ...prevSteps,
        two: { ...prevSteps.two, completed: true },
      }));
    } else {
      setSteps((prevSteps) => ({
        ...prevSteps,
        two: { ...prevSteps.two, completed: false },
      }));
    }
  }, [
    retailerId,
    realTitle,
    realDescription,
    selectedFile,
    realCode,
    range,
    site,
    gender,
    notificationType,
    realDiscount,
    selectedCategory,
    customCategoriesResult,
    // steps,
  ]);

  const handleSubmission = async () => {
    try {
      const data = new FormData();
      data.append("title", realTitle);
      data.append("description", realDescription);
      data.append("code", realCode);
      data.append(
        "start_date",
        range[0]?.startDate ? format(range[0].startDate, "yyyy-MM-dd") : null
      );
      data.append(
        "end_date",
        range[0]?.startDate ? format(range[0].endDate, "yyyy-MM-dd") : null
      );
      data.append("site", site);
      data.append("gender", gender);
      data.append("notification_type", notificationType);
      data.append("discount_percentage", realDiscount);
      data.append("retailer_ids", [retailerId]);
      data.append(
        "category_ids",
        selectedCategory
          ? JSON.stringify([{ category_id: selectedCategory }])
          : JSON.stringify(customCategoriesResult)
      );
      data.append("media", selectedFile);
      data.append("external_link", getValues("external_link"));

      const response = await createCampaign(data);
      // Show success message
      addToast("New campaign succesfully created", {
        type: "success",
        heading: "Congratulations",
      });
      setTimeout(() => {
        //redirect back to campaigns
        router.push("/admin/campaign");
      }, 1500);
    } catch (error) {
      console.error("Error:", error);
      addToast("Failed to create campaign", {
        type: "error",
        heading: "Error",
      });
    }
  };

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
                    onClick={() => router.push("/admin/campaign")}
                  />{" "}
                  Back to Campaign List
                </span>
                <h2>Create Campaign</h2>
              </div>
              <div className="right">
                <button className="grey">
                  <RiDeleteBinLine /> Save to Draft
                </button>
                <button
                  disabled={!steps.one.completed || !steps.two.completed}
                  className="default"
                  onClick={() => handleSubmission()}
                >
                  <IoIosCheckmarkCircle /> Publish Campaign
                </button>
              </div>
            </div>

            <div className="create-process">
              <aside className="progression">
                <div>
                  <span className={`${steps.one.completed ? "completed" : ""}`}>
                    1
                  </span>
                  Campaign Details
                </div>
                <div>
                  <span className={`${steps.two.completed ? "completed" : ""}`}>
                    2
                  </span>
                  Campaign Settings
                </div>
              </aside>
              <main>
                <h4>Campaign Details</h4>
                <section>
                  <div className="custom">
                    <label>Campaigner</label>
                    <CustomSelect
                      options={
                        loading
                          ? [{ value: "", label: "loading" }]
                          : sellers.map((seller) => {
                              return {
                                value: seller.id,
                                label: seller.name,
                              };
                            })
                      }
                      value={retailerId}
                      onChange={setRetailerId}
                      placeholder="select campaign owner"
                      searchable={false}
                    />
                  </div>

                  <InputTwo
                    type="text"
                    name="title"
                    label="Campaign Title"
                    placeholder="enter campaign name"
                    errors={errors.title}
                    width="half"
                    {...register("title", {
                      required: "Campaign name is required",
                    })}
                  />

                  <Textarea
                    type="text"
                    name="description"
                    label="Campaign Description"
                    placeholder="enter campaign details"
                    errors={errors.description}
                    width="full"
                    height="165px"
                    {...register("description", {
                      required: "Description is required",
                    })}
                  />

                  <div className="custom">
                    <label>Campaign Media</label>
                    {previewUrl ? (
                      <div className="img-holder">
                        <img src={previewUrl} alt="photo" />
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
                </section>
                <h4>Campaign Settings</h4>
                <section>
                  <InputTwo
                    type="text"
                    name="title"
                    label="Campaign Code"
                    placeholder="create campaign code"
                    errors={errors.code}
                    width="half"
                    {...register("code", {
                      required: "Campaign code is required",
                    })}
                  />
                  <div className="date-range-container">
                    <label>Campaign Runtime</label>
                    <button
                      className="date-range-button"
                      onClick={toggleDateRangeCalendar}
                    >
                      {range[0]?.startDate ? (
                        <span className="cal-display">
                          <span>{`${format(
                            range[0].startDate,
                            "MMM dd, yyyy"
                          )} - ${format(
                            range[0].endDate,
                            "MMM dd, yyyy"
                          )}`}</span>
                          <RxCross2
                            className="cancel-icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              resetDateRange();
                            }}
                          />
                        </span>
                      ) : (
                        <span className="cal-display">
                          <span>select campaign runtime</span> <CiCalendar />
                        </span>
                      )}
                    </button>
                    {showDateRangeCalendar && (
                      <div className="date-range-calendar">
                        <DateRange
                          editableDateInputs={true}
                          onChange={handleDateRangeChange}
                          moveRangeOnFirstSelection={false}
                          ranges={range}
                        />
                      </div>
                    )}
                  </div>
                  <div className="custom">
                    <label>Campaign Site</label>
                    <CustomSelect
                      options={[
                        { value: "all", label: "All" },
                        { value: "seller_page", label: "Seller Page Only" },
                        { value: "home_page", label: "Home Page Feed Only" },
                      ]}
                      value={site}
                      onChange={setSite}
                      placeholder="select campaign site"
                      searchable={false}
                    />
                  </div>

                  <div className="custom">
                    <label>Gender</label>
                    <CustomSelect
                      options={[
                        { value: "all", label: "All" },
                        { value: "male", label: "Male" },
                        { value: "female", label: "Female" },
                      ]}
                      value={gender}
                      onChange={setGender}
                      placeholder="select target gender"
                      searchable={false}
                    />
                  </div>
                  <div className="custom">
                    <label>Notification Type</label>
                    <CustomSelect
                      options={[
                        { value: "all", label: "All" },
                        { value: "app", label: "App Only" },
                        { value: "email", label: "Email Only" },
                      ]}
                      value={notificationType}
                      onChange={setNotificationType}
                      placeholder="select notification channel"
                      searchable={false}
                    />
                  </div>
                  <div className="custom">
                    <label>Categories</label>
                    <CustomSelect
                      options={
                        loading
                          ? [{ value: "", label: "loading" }]
                          : categories.map((category) => {
                              return {
                                value: category.value,
                                label: category.label,
                              };
                            })
                      }
                      value={selectedCategory}
                      onChange={setSelectedCategory}
                      placeholder="select product category"
                      searchable={false}
                    />
                  </div>
                  <InputTwo
                    type="number"
                    name="discount"
                    label="Discount Percent"
                    placeholder="enter discount percent"
                    errors={errors.discount}
                    width="half"
                    {...register("discount", {
                      required: "Discount percentage is required",
                    })}
                  />
                  <InputTwo
                    type="text"
                    name="external_link"
                    label="Clickability"
                    placeholder="enter external link"
                    errors={errors.external_link}
                    width="full"
                    {...register("external_link", {})}
                  />
                </section>
              </main>
            </div>
          </>
        </div>
      </main>
      {customCategoryDisplay && (
        <CustomCategorySelect
          categories={allCategories}
          onClose={handleCustomCategoryClose}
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

export default CreateCampaignPage;
