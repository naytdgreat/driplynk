"use client";
import Link from "next/link";
import "../../../../styles/admin.css";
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
import { useAuth } from "@/hooks/useAuth";
import SellerNavigation from "../../../../../components/seller/navigation/sellerNavigation";
import SellerSidebar from "../../../../../components/seller/sidebar/sidebar";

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
                />{" "}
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
          <div className="categories">
            <div className="main">
              <button>Clothing</button>
              <button>Shoes</button>
              <button>Accessories</button>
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
