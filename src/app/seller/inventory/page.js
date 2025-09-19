"use client";
import Link from "next/link";
import "../../../styles/admin.css";

import { RiCheckboxCircleFill } from "react-icons/ri";

import { HiOutlinePlusSmall } from "react-icons/hi2";

import { useEffect, useState } from "react";

import { RiExpandUpDownLine } from "react-icons/ri";
import BulletWithBg from "../../../../components/ui/common/bulletWithBg";
import BadgeWithIcon from "../../../../components/ui/common/badgeWithIcon";
import { CiCalendar } from "react-icons/ci";

import AdminNavigation from "../../../../components/admin/navigation/adminNavigation";
import Progress from "../../../../components/ui/common/progress";
import CustomSelect from "../../../../components/ui/forms/select";
import Input from "../../../../components/ui/forms/input";
import { DateRange } from "react-date-range";
import { add, format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { RxCross2 } from "react-icons/rx";

import api from "@/api/api";
import {
  cleanAndFormat,
  formatToNumber,
  getStockLevel,
  sortResult,
  trimString,
} from "@/common/commonFunctions";
import Pagination from "../../../../components/admin/pagination";
import AdminSidebar from "../../../../components/admin/sidebar/sidebar";
import { IoInformationCircle, IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import StockSettings from "../../../../components/admin/stockSettings";
import ProductInfo from "../../../../components/admin/productInfo";
import TableOptionsInventory from "../../../../components/admin/tableOptionsInventory";
import Backdrop from "../../../../components/ui/common/backdrop";
import { Toast, useToast } from "@/hooks/toast";
import { useForm } from "react-hook-form";
import { BiTrash } from "react-icons/bi";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import SellerSidebar from "../../../../components/seller/sidebar/sidebar";
import SellerNavigation from "../../../../components/seller/navigation/sellerNavigation";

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

const Inventory = () => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) router.push("/login"); //redirect to login
    if (!user.roles.includes("admin")) router.push("/"); //redirect to user page
  }, [router]);

  const { toasts, addToast, removeToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [categories, setCategories] = useState([]);
  const [queryParams, setQueryParams] = useState({
    page: 1,
  });
  const [showStockSettings, setShowStockSettings] = useState(false);
  const [selections, setSelections] = useState([]);
  const [sortBy, setSortBy] = useState(null);
  const [order, setOrder] = useState("asc");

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
      const response = await api.get("/retailer/products", {
        params: queryParams,
      });
      const retrievedData = response?.data?.data || [];

      // Add checked property directly to each product
      const productsWithSelection = retrievedData.products.map((product) => ({
        ...product,
        checked: false,
      }));

      setProducts(
        order
          ? sortResult(productsWithSelection, sortBy, order)
          : productsWithSelection
      );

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
      if (error.response.data.statusCode === 404) {
        console.log("We have 404");
        setProducts([]);
      }
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [queryParams]);

  const handleSort = (selSortBy) => {
    console.log(sortBy, selSortBy);
    if (sortBy === selSortBy) {
      setProducts(sortResult(products, selSortBy, order));
      setSortBy(selSortBy);
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setProducts(sortResult(products, selSortBy, "asc"));
      setSortBy(selSortBy);
      setOrder("desc");
    }
  };

  const [actionOpen, setActionOpen] = useState(false);
  const toggleActions = () => {
    setActionOpen(!actionOpen);
  };
  const [selectedValue, setSelectedValue] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedStockLevel, setSelectedStockLevel] = useState(null);
  const [availability, setAvailability] = useState(null);
  const [selectedDateRange, setSelectedDateRange] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [gender, setGender] = useState(null);

  const [range, setRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);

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

  const [selectedId, setSelectedId] = useState(null);
  const [showProdDetails, setShowProdDetails] = useState(false);
  const handleSelectId = (productId) => {
    setSelectedId(productId);
    setShowProdDetails(true);
  };

  const handleShowFlagModal = (productId) => {
    setSelectedId(productId);
    setShowFlagProduct(true);
  };

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const handleShowDeleteModal = (productId) => {
    setSelectedId(productId);
    setShowDeleteModal(true);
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

  // const flagProduct = () => {
  //   console.log("flag product with ID: " + selectedId);
  // };

  const flagProduct = async () => {
    try {
      const note = getValues("note");
      let response = null;

      if (multiSelect) {
        const selectedIDs = () => {
          return products
            .filter((product) => product.checked)
            .map((product) => product.id);
        };
        //console.log(selectedIDs);
        const data = {
          product_ids: selectedIDs(),
          status: "flagged_for_deletion",
          note: note,
        };
        response = await api.patch(`/dashboard/products-status`, data, {
          headers: {
            "Content-Type": "application/json",
          },
        });
      } else {
        const data = {
          product_ids: [selectedId],
          status: "flagged_for_deletion",
          note: note,
        };
        response = await api.patch(`/dashboard/products-status`, data, {
          headers: {
            "Content-Type": "application/json",
          },
        });
        //response = await api.patch(`/dashboard/product/${selectedId}`);
      }

      console.log(response);
      if (response.data.statusCode === 200) {
        addToast("Product(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowFlagProduct(false);
          fetchProducts();
        }, 1000);

        return true;
      }
    } catch (error) {
      console.log(error);
      // addToast(error.response.data.message, {
      //   type: "error",
      // });
      //show login modal
    }
  };

  const deleteProduct = async () => {
    try {
      let response = null;

      if (multiSelect) {
        const selectedIDs = () => {
          return products
            .filter((product) => product.checked)
            .map((product) => product.id);
        };
        //console.log(selectedIDs);
        const data = { product_ids: selectedIDs() };
        response = await api.delete(`/dashboard/batch-products`, {
          data: data,
        });
      } else {
        response = await api.delete(`/dashboard/product/${selectedId}`);
      }

      console.log(response);
      if (response.data.statusCode === 200) {
        addToast("Product(s) deleted", { type: "success" });
        setMultiSelect(null);
        setSelectedId(null);
        setTimeout(() => {
          setShowDeleteModal(false);
          fetchProducts();
        }, 1000);

        return true;
      }
    } catch (error) {
      console.log(error.response.data.message);
      addToast(error.response.data.message, {
        type: "error",
      });
      //show login modal
    }
  };

  const [showFlagProduct, setShowFlagProduct] = useState(false);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [checkedProducts, setCheckedProducts] = useState();
  const [multiSelect, setMultiSelect] = useState(false);

  const [actions, setActions] = useState([
    { value: "select", label: "select" },
    {
      value: "select-all",
      label: "Select All",
      color: "red",
    },
  ]);

  const [selectAll, setSelectAll] = useState(false);

  const handleSelection = (productId) => {
    console.log(productId);

    setProducts((prevProducts) => {
      const updatedProducts = prevProducts.map((product) =>
        product.id === productId
          ? { ...product, checked: !product.checked }
          : product
      );
      // Get all checked products
      const checked = updatedProducts.filter((product) => product.checked);
      if (checked.length > 0) {
      }
      setCheckedProducts(checked);
      //

      return updatedProducts;
    });
  };

  const handleOpen = (productId) => {
    setSelectedId(productId);
    setShowProdDetails(true);
  };

  const handleSelectProduct = (productId) => {
    console.log("clicked");
    setShowCheckboxes(true);
    handleSelection(productId);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          checked: false,
        }))
      );
      setSelectAll(false);
    } else {
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          checked: true,
        }))
      );
      setSelectAll(true);
    }
  };

  useEffect(() => {
    if (selectedAction === "select") {
      setShowCheckboxes(true);
    } else if (selectedAction === "select-all") {
      setShowCheckboxes(true);
      //mark all
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          checked: true,
        }))
      );
      setSelectAll(true);
    } else if (selectedAction === "delete-selected") {
      setMultiSelect(true);

      //show delete modal
      setShowDeleteModal(true);
    } else if (selectedAction === "flag-selected") {
      setMultiSelect(true);

      //show delete modal
      setShowFlagProduct(true);
    } else {
      setShowCheckboxes(false);
      setProducts((prevProducts) =>
        prevProducts.map((product) => ({
          ...product,
          checked: false,
        }))
      );
    }
  }, [selectedAction]);

  useEffect(() => {
    if (products.some((product) => product.checked === true)) {
      console.log("an item selected");
      setActions([
        { value: "select", label: "select" },
        {
          value: "select-all",
          label: "Select All",
          color: "red",
        },
        {
          value: "delete-selected",
          label: "Delete Selected",
          color: "red",
        },
        {
          value: "flag-selected",
          label: "Flag Selected",
          color: "red",
        },
      ]);
    } else {
      setActions([
        { value: "select", label: "select" },
        {
          value: "select-all",
          label: "Select All",
          color: "red",
        },
      ]);
    }
  }, [products]);

  const handleSearch = (data) => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      search: data.search,
      page: 1,
    }));
  };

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

  useEffect(() => {
    setQueryParams((prevParams) => ({
      ...prevParams,
      gender: gender,
      availability: availability,
      category_id: selectedCategory,
      // stock_level: selectedStockLevel,
      status: selectedStatus,
      date_min: range[0]?.startDate
        ? format(range[0].startDate, "yyyy-MM-dd")
        : null,
      date_max: range[0]?.endDate
        ? format(range[0].endDate, "yyyy-MM-dd")
        : null,
    }));
  }, [
    selectedCategory,
    gender,
    availability,
    selectedStockLevel,
    selectedStatus,
    range,
  ]);

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [addType, setAddType] = useState("single");
  const handleAddSelection = () => {
    addType === "single" ? router.push("/seller/inventory/add-product") : null;
  };

  return (
    <div className="admin">
      <SellerSidebar />
      <main>
        <SellerNavigation />
        <div className="content">
          <>
            <div className="top-head">
              <div className="left">
                <h2>Inventory</h2>
                <span>Manage and keep track of seller products</span>
              </div>
              <button onClick={() => setShowAddProduct(true)}>
                <HiOutlinePlusSmall /> Add Product
              </button>
            </div>

            <div className="overview">
              <div style={{ border: "none", padding: "0" }} className={`full`}>
                <div className="invent-filters">
                  <div className="table-filters">
                    <form onSubmit={handleSubmit(handleSearch)}>
                      <Input
                        margin="0 0 0 0"
                        inputThumbnail="/images/icons/search.svg"
                        placeholder="Search..."
                        errors={errors.search}
                        {...register("search", {})}
                      />
                    </form>

                    {!categoryLoading && categories.length > 0 && (
                      <CustomSelect
                        options={categories.map((category) => ({
                          value: category.id,
                          label: category.name,
                        }))}
                        value={selectedCategory}
                        onChange={setSelectedCategory}
                        placeholder="Category"
                        searchable={false}
                      />
                    )}
                    <CustomSelect
                      options={[
                        { value: "unisex", label: "Unisex" },
                        { value: "male", label: "Male" },
                        { value: "female", label: "Female" },
                        { value: "kids", label: "Kids" },
                      ]}
                      value={gender}
                      onChange={setGender}
                      placeholder="Gender"
                      searchable={false}
                    />
                    {/* <CustomSelect
                      options={[
                        { value: "all", label: "All levels" },
                        { value: "low", label: "Low" },
                        { value: "limited", label: "Limited" },
                        { value: "high", label: "High" },
                      ]}
                      value={selectedStockLevel}
                      onChange={setSelectedStockLevel}
                      placeholder="Availability"
                      searchable={false}
                    /> */}
                    <CustomSelect
                      options={[
                        { value: "", label: "All" },
                        { value: "just_in", label: "Just In" },
                        { value: "restocked", label: "Restocked" },
                        { value: "limited_stock", label: "Limited Stock" },
                        { value: "out_of_stock", label: "Out of Stock" },
                        { value: "in_stock", label: "In Stock" },
                      ]}
                      value={availability}
                      onChange={setAvailability}
                      placeholder="Availability"
                      searchable={false}
                    />

                    <div className="date-range-container">
                      <button
                        className="date-range-button"
                        onClick={toggleDateRangeCalendar}
                      >
                        {range[0]?.startDate ? (
                          <>
                            {`${format(
                              range[0].startDate,
                              "MMM dd, yyyy"
                            )} - ${format(range[0].endDate, "MMM dd, yyyy")}`}
                            <RxCross2
                              className="cancel-icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                resetDateRange();
                              }}
                            />
                          </>
                        ) : (
                          <>
                            Date
                            <CiCalendar />
                          </>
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

                    <CustomSelect
                      options={[
                        { value: "all", label: "All Statuses" },
                        { value: "live", label: "Live" },
                        { value: "pending", label: "Pending" },
                        { value: "inactive", label: "Inactive" },
                        { value: "deleted", label: "Deleted" },
                      ]}
                      value={selectedStatus}
                      onChange={setSelectedStatus}
                      placeholder="Status"
                      searchable={false}
                    />
                  </div>
                  <div>
                    <CustomSelect
                      options={actions}
                      value={selectedAction}
                      onChange={setSelectedAction}
                      placeholder="Actions"
                      searchable={false}
                    />
                  </div>
                </div>

                <table className="admintable">
                  <thead>
                    <tr>
                      <th>
                        <div className="theader">
                          <input
                            onChange={() => handleSelectAll()}
                            checked={selectAll}
                            style={{
                              display: `${!showCheckboxes ? "none" : ""}`,
                            }}
                            type="checkbox"
                          />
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
                            onClick={() => handleSort("category_name")}
                          />
                        </div>
                      </th>
                      {/* <th>
                        <div className="theader">
                          <span>Date & Time</span>
                          <RiExpandUpDownLine
                            onClick={() => handleSort("date")}
                          />
                        </div>
                      </th> */}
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
                            onClick={() => handleSort("available_stocks")}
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
                          <Loader />.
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
                            <td width={"300px"}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "10px",
                                }}
                              >
                                <input
                                  onChange={() => handleSelection(product.id)}
                                  checked={product.checked}
                                  style={{
                                    display: `${!showCheckboxes ? "none" : ""}`,
                                  }}
                                  type="checkbox"
                                />
                                <div className="card-two">
                                  <img src={productImg} />
                                  <div>
                                    <h4
                                      onClick={() => handleSelectId(product.id)}
                                    >
                                      {trimString(product.name, 60)}
                                    </h4>
                                    <span>{product.code}</span>
                                  </div>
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
                            {/* <td>{product.date || "12 Sept, 2025 09:00AM"}</td> */}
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
                              {product.status === "deleted" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(product.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <BiTrash style={{ fontSize: "16px" }} />
                                  }
                                />
                              )}
                              {product.status === "flagged_for_deletion" && (
                                <BadgeWithIcon
                                  text={cleanAndFormat(product.status)}
                                  type="error"
                                  color="rgba(251, 55, 72, 1)"
                                  bRadius="6px"
                                  icon={
                                    <BiTrash style={{ fontSize: "16px" }} />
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
                              <TableOptionsInventory
                                productId={product.id}
                                checked={product.checked}
                                onOpen={() => handleOpen(product.id)}
                                onSelect={() => handleSelectProduct(product.id)}
                                onFlag={() => handleShowFlagModal(product.id)}
                                onDelete={() =>
                                  handleShowDeleteModal(product.id)
                                }
                              />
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
                    setQueryParams((prevParams) => ({
                      ...prevParams,
                      page: newPage,
                    }));
                  }}
                />
              </div>
            </div>
          </>
        </div>
      </main>
      {showStockSettings && (
        <StockSettings onClose={() => setShowStockSettings(false)} />
      )}
      {showProdDetails && selectedId && (
        <ProductInfo
          productId={selectedId}
          onClose={() => setShowProdDetails(false)}
        />
      )}
      {showFlagProduct && (
        <div className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body" style={{ textAlign: "left" }}>
                <div>
                  <span className="orange">
                    <IoWarning />
                  </span>
                </div>
                <h4>Flag Product</h4>
                <p style={{ color: "rgba(82, 88, 102, 1)" }}>
                  This will flag product on seller dashboard, labelled as
                  Flagged and removed from shopping page to stop incoming orders
                  for this product(s). Are you sure you want to flag selected
                  product(s)?
                </p>
                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to flag selected product(s)?
                </p>
                <h5 style={{ marginBottom: "5px" }}>Note to seller</h5>
                <textarea
                  className="modal-textarea"
                  placeholder="Drop note"
                  {...register("note", {
                    required: "note is required",
                  })}
                ></textarea>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowFlagProduct(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={flagProduct}>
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
                <h4>Delete Product</h4>

                <p
                  style={{ color: "rgba(82, 88, 102, 1)", marginBottom: "5px" }}
                >
                  Are you sure you want to delete selected product(s)?
                </p>
              </div>
              <div className="btn-group">
                <button
                  className="dcancel"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button className="dcommit" onClick={deleteProduct}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showAddProduct && (
        <div style={{ position: "absolute" }} className={`cart-remove show`}>
          <Backdrop />
          <div style={{ left: "0px" }} className="action-container">
            <div className="action-modal">
              <div className="body">
                <div>
                  <span className="blue">
                    <IoInformationCircle />
                  </span>
                </div>
                <h4>Add Product</h4>

                <div className="btn-grouped">
                  <button
                    onClick={() => setAddType("single")}
                    className={addType === "single" ? "active" : ""}
                  >
                    Singular Upload
                  </button>
                  <button
                    onClick={() => setAddType("batch")}
                    className={addType === "batch" ? "active" : ""}
                  >
                    Batch Upload
                  </button>
                </div>
              </div>
              <div className="btn-group">
                <button
                  className="dcommit"
                  onClick={() => setShowAddProduct(false)}
                >
                  Cancel
                </button>
                <button className="blue" onClick={() => handleAddSelection()}>
                  Continue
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

export default Inventory;
