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
import { permanentRedirect, useRouter } from "next/navigation";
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
import Loader from "../../../../../components/ui/loader";
import LoaderWithText from "../../../../../components/ui/loaderWithText";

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
    throw error;
  }
}

const UpdateProductPage = ({ params }) => {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (user) {
      if (!user.roles.includes("retailer")) {
        permanentRedirect("/");
      }
    } else {
      permanentRedirect("/");
    }
  }, []);
  const { toasts, addToast, removeToast } = useToast();
  const { id } = use(params);
  const productId = parseInt(id);

  const [loading, setLoading] = useState(false);
  const [catLoading, setCatLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/retailer/product/${productId}`, {});
      const retrievedData = response?.data?.data || {};
      setProduct(retrievedData.product);

      if (retrievedData.product) {
        const productData = retrievedData.product;
        setValue("name", productData.name);
        setValue("description", productData.description);
        setValue("product_details", productData.product_details);
        setValue("gender", productData.gender);
        setValue("price", productData.price);
        setValue("total_stock", productData.total_stock);
        setValue("discount", productData.discount);
        setValue("apply_discount", productData.apply_discount.toString());

        setSelectedCategory(productData.category_id);
        setSelectedSubCategory(productData.subcategory_id);

        if (
          productData.product_variants &&
          productData.product_variants.length > 0
        ) {
          // Process variants sequentially to avoid overwhelming the browser
          const formattedVariants = [];

          for (const [
            variantIndex,
            variant,
          ] of productData.product_variants.entries()) {
            try {
              let mainImageFile = null;
              const sideImageFiles = [];

              formattedVariants.push({
                variant_id: variant.variant_id,
                color: variant.color,
                style: variant.style,
                stock_level: variant.total_stock,
                images: {
                  main_image: {
                    file: mainImageFile,
                    preview: variant.images.main_image,
                    existing: variant.images.main_image,
                  },
                  side_images: variant.images.side_images.map((img, index) => ({
                    file: sideImageFiles[index] || null,
                    preview: img,
                    existing: img,
                  })),
                },
                available_sizes: variant.available_sizes,
                status: variant.status,
              });
            } catch (error) {
              // Add variant without converted images
              formattedVariants.push({
                variant_id: variant.variant_id,
                color: variant.color,
                style: variant.style,
                stock_level: variant.total_stock,
                images: {
                  main_image: {
                    file: null,
                    preview: variant.images.main_image,
                    existing: variant.images.main_image,
                    isConverted: false,
                  },
                  side_images: variant.images.side_images.map((img) => ({
                    file: null,
                    preview: img,
                    existing: img,
                    isConverted: false,
                  })),
                },
                available_sizes: variant.available_sizes,
                status: variant.status,
              });
            }
          }

          setVariants(formattedVariants);
          setVariantCount(formattedVariants.length);
        }
      }
    } catch (error) {
      addToast("Failed to load product data", { type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchCategories = async () => {
    try {
      setCatLoading(true);
      const data = await getCategories();
      const fetchedCategories = data?.data?.subcategories;
      setCategories(fetchedCategories);
    } catch (err) {
      //Log error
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

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    trigger,
    getValues,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      gender: "unisex",
      apply_discount: "false",
      name: "",
      description: "",
      price: "",
      total_stock: "",
      discount: "0",
    },
  });

  // Variant management
  const [variantCount, setVariantCount] = useState(1);
  const [variants, setVariants] = useState([
    {
      color: "",
      style: "",
      stock_level: 0,
      images: {
        main_image: {
          file: null,
          preview: "",
          existing: "",
        },
        side_images: [],
      },
      available_sizes: [],
      status: "live",
    },
  ]);
  const [currentVariant, setCurrentVariant] = useState(0);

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
          images: {
            main_image: { file: null, preview: "", existing: "" },
            side_images: [],
          },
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

  const handleVariantSelect = (index) => {
    setCurrentVariant(index);
  };

  // Image handling functions
  const handleImageUpload = (event, imageType, sideImageIndex = null) => {
    const file = event.target.files[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      addToast("Only JPG and PNG files are allowed", {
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

    const reader = new FileReader();
    reader.onload = (e) => {
      const updatedVariants = [...variants];

      if (imageType === "main_image") {
        updatedVariants[currentVariant].images.main_image = {
          file: file,
          preview: e.target.result,
          existing: "",
        };
      } else if (imageType === "side_image") {
        if (sideImageIndex === null) {
          updatedVariants[currentVariant].images.side_images.push({
            file: file,
            preview: e.target.result,
            existing: "",
          });
        } else {
          updatedVariants[currentVariant].images.side_images[sideImageIndex] = {
            file: file,
            preview: e.target.result,
            existing: "",
          };
        }
      }

      setVariants(updatedVariants);
    };

    reader.readAsDataURL(file);
  };

  const deleteImage = async (imageUrl, variantId) => {
    try {
      const response = await api.delete(
        `/retailer/product-image/${variantId}`,
        {
          data: { image_url: imageUrl },
        }
      );

      if (response.data.statusCode === 200) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
  };

  const removeImage = async (imageType, sideImageIndex = null) => {
    const updatedVariants = [...variants];
    const currentVariantData = updatedVariants[currentVariant];

    try {
      if (imageType === "main_image") {
        if (currentVariantData.images.main_image.existing) {
          // Delete existing image from server
          const success = await deleteImage(
            currentVariantData.images.main_image.existing,
            currentVariantData.variant_id
          );

          if (success) {
            updatedVariants[currentVariant].images.main_image = {
              file: null,
              preview: "",
              existing: "",
            };
          } else {
            addToast("Failed to delete main image from server", {
              type: "error",
            });
            return; // Don't proceed if deletion failed
          }
        } else {
          // Just remove locally uploaded image
          updatedVariants[currentVariant].images.main_image = {
            file: null,
            preview: "",
            existing: "",
          };
        }
      } else if (imageType === "side_image") {
        if (sideImageIndex !== null) {
          const sideImage =
            currentVariantData.images.side_images[sideImageIndex];

          if (sideImage.existing) {
            // Delete existing image from server
            const success = await deleteImage(
              sideImage.existing,
              currentVariantData.variant_id
            );

            if (success) {
              updatedVariants[currentVariant].images.side_images.splice(
                sideImageIndex,
                1
              );
            } else {
              addToast("Failed to delete side image from server", {
                type: "error",
              });
              return; // Don't proceed if deletion failed
            }
          } else {
            // Just remove locally uploaded image
            updatedVariants[currentVariant].images.side_images.splice(
              sideImageIndex,
              1
            );
          }
        }
      }

      setVariants(updatedVariants);
      addToast("Image removed successfully", { type: "success" });
    } catch (error) {
      addToast("Error removing image", { type: "error" });
    }
  };

  // Size selection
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

  const toggleSize = (sizeLabel) => {
    const updatedVariants = [...variants];
    const currentSizes = updatedVariants[currentVariant].available_sizes;

    if (currentSizes.includes(sizeLabel)) {
      updatedVariants[currentVariant].available_sizes = currentSizes.filter(
        (size) => size !== sizeLabel
      );
    } else {
      updatedVariants[currentVariant].available_sizes = [
        ...currentSizes,
        sizeLabel,
      ];
    }

    setVariants(updatedVariants);
  };

  const [submitting, setSubmitting] = useState(false);

  // Form submission for UPDATE
  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      const formData = new FormData();

      // Add basic product info
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("product_details", data.product_details);
      formData.append("gender", data.gender);
      formData.append("price", data.price);
      formData.append("total_stock", data.total_stock);
      formData.append("discount", data.discount);
      formData.append("apply_discount", data.apply_discount);
      formData.append("category_id", selectedCategory);
      formData.append("subcategory_id", selectedSubCategory);

      // Add a flag to indicate we want to keep existing images if conversion failed
      formData.append("keep_existing_images", "true");

      // Add variants
      variants.forEach((variant, index) => {
        if (variant.variant_id) {
          formData.append(
            `product_variants[${index}][variant_id]`,
            variant.variant_id
          );
        }

        formData.append(`product_variants[${index}][color]`, variant.color);
        formData.append(`product_variants[${index}][style]`, variant.style);
        formData.append(
          `product_variants[${index}][total_stock]`,
          variant.stock_level
        );
        formData.append(`product_variants[${index}][status]`, variant.status);

        // Add available sizes
        variant.available_sizes.forEach((size, sizeIndex) => {
          formData.append(
            `product_variants[${index}][available_sizes][${sizeIndex}]`,
            size
          );
        });

        // Add main image - only if it was successfully converted
        if (variant.images.main_image.file) {
          formData.append(
            `product_variants[${index}][main_image]`,
            variant.images.main_image.file
          );
        } else {
          // Send the URL so backend can handle it
          formData.append(
            `product_variants[${index}][main_image_url]`,
            variant.images.main_image.existing
          );
        }

        // Add side images
        variant.images.side_images.forEach((sideImage, sideIndex) => {
          if (sideImage.file) {
            formData.append(
              `product_variants[${index}][side_images][${sideIndex}]`,
              sideImage.file
            );
          } else {
            // Send the URL for the backend to handle
            formData.append(
              `product_variants[${index}][side_image_urls][${sideIndex}]`,
              sideImage.existing
            );
          }
        });
      });

      // Send API request
      const response = await api.post(
        `/retailer/update-product/${productId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (
        response.data.statusCode === 200 ||
        response.data.statusCode === 201
      ) {
        setSubmitting(false);
        addToast("Product updated successfully", { type: "success" });
        router.push("/seller/inventory");
      }
    } catch (error) {
      setSubmitting(false);
      addToast(error.response?.data?.message || "Failed to update product", {
        type: "error",
      });
    }
  };

  // Check if form is valid for submission
  const isFormValid = () => {
    const basicFieldsValid = isValid && selectedCategory && selectedSubCategory;
    const variantsValid = variants.every(
      (variant) =>
        variant.color &&
        variant.style &&
        (variant.images.main_image.preview ||
          variant.images.main_image.existing) &&
        variant.images.side_images.length > 0 &&
        variant.available_sizes.length > 0
    );

    return basicFieldsValid && variantsValid;
  };

  // Add this useEffect to handle image loading errors
  useEffect(() => {
    // Add error handling for images that fail to load in the UI
    const handleImageError = (e) => {
      const img = e.target;
      // Try to reload with cache busting
      img.src =
        img.src +
        (img.src.includes("?") ? "&" : "?") +
        "t=" +
        new Date().getTime();
    };

    // Add event listeners to all images
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
      img.addEventListener("error", handleImageError);
    });

    return () => {
      // Clean up event listeners
      images.forEach((img) => {
        img.removeEventListener("error", handleImageError);
      });
    };
  }, [variants]);

  const handleShowDeleteModal = (productId) => {
    setSelectedId(productId);
    setShowDeleteModal(true);
  };

  const [deleting, setDeleting] = useState(false);

  const deleteProduct = async () => {
    try {
      setDeleting(true);
      const response = await api.delete(`/retailer/product/${productId}`);

      if (response.data.statusCode === 200) {
        addToast("Product deleted", { type: "success" });
        setTimeout(() => {
          //setShowDeleteModal(false);
          router.push("/seller/inventory");
        }, 1000);

        return true;
      }
    } catch (error) {
      addToast(error.response.data.message, {
        type: "error",
      });
    } finally {
      setDeleting(true);
    }
  };

  if (loading) {
    return (
      <div className="admin">
        <SellerSidebar />
        <main>
          <SellerNavigation />
          <div className="content">
            <div className="w-full h-screen flex items-center justify-center">
              <Loader />
            </div>
          </div>
        </main>
      </div>
    );
  }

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
              <h2>Update Product</h2>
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
                onClick={handleSubmit(onSubmit)}
                disabled={!isFormValid() || submitting}
              >
                <BiCheckCircle />{" "}
                {submitting ? "Updating..." : "Update Product"}
              </button>
            </div>
          </div>
          <div className="list-categories">
            <div className="cat">
              {catLoading ? (
                <Loader />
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
          {product?.status === "deleted" && product?.note && (
            <div className="seller-note deleted">
              <strong>Note From Admin:</strong>
              <p>{product.note}</p>
            </div>
          )}
          {product?.status === "flagged_for_deletion" && product?.note && (
            <div className="seller-note deleted">
              <strong>Note From Admin:</strong>
              <p>{product.note}</p>
            </div>
          )}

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
                  height="100px"
                  {...register("description", {
                    required: "Product description is required",
                  })}
                />
                <Textarea
                  type="text"
                  name="product_details"
                  label="Product Details"
                  placeholder="enter product details"
                  errors={errors.product_details}
                  width="full"
                  height="165px"
                  {...register("product_details", {
                    required: "Product details are required",
                  })}
                />
                <div className="rodeo-group">
                  <label>Product Type</label>
                  <div>
                    <RadioLabeled
                      name="gender"
                      value="unisex"
                      checked={watch("gender") === "unisex"}
                      label="Unisex"
                      {...register("gender", {})}
                    />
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
                        name={`color_${index}`}
                        label={`Color ${index + 1}`}
                        placeholder="enter color"
                        errors={errors[`color_${index}`]}
                        value={variant.color}
                        width="full"
                        onChange={(e) => {
                          const updatedVariants = [...variants];
                          updatedVariants[index].color = e.target.value;
                          setVariants(updatedVariants);
                        }}
                      />
                      <InputTwo
                        type="text"
                        name={`style_${index}`}
                        label={`Style ${index + 1}`}
                        placeholder="enter style"
                        errors={errors[`style_${index}`]}
                        value={variant.style}
                        width="full"
                        onChange={(e) => {
                          const updatedVariants = [...variants];
                          updatedVariants[index].style = e.target.value;
                          setVariants(updatedVariants);
                        }}
                      />
                      <InputTwo
                        type="text"
                        name={`stock_level_${index}`}
                        label="Stock Level"
                        placeholder="enter stock level"
                        errors={errors[`stock_level_${index}`]}
                        value={variant.stock_level}
                        width="full"
                        onChange={(e) => {
                          const updatedVariants = [...variants];
                          updatedVariants[index].stock_level = e.target.value;
                          setVariants(updatedVariants);
                        }}
                      />

                      <div className="sizes">
                        <div className="sec-header">
                          <div>
                            <strong>Available Sizes</strong>
                          </div>
                        </div>
                        <div className="object-sizes">
                          {sampleSizes.map((size) => {
                            const available = variant.available_sizes.includes(
                              size.label
                            );
                            return (
                              <span
                                key={size.label}
                                className={`${available ? "available" : ""}`}
                                onClick={() => toggleSize(size.label)}
                                style={{ cursor: "pointer" }}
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
                        {variant.images.main_image.preview ||
                        variant.images.main_image.existing ? (
                          <div className="img-holder">
                            <img
                              src={
                                variant.images.main_image.preview ||
                                variant.images.main_image.existing
                              }
                              alt="photo"
                            />
                            <span onClick={() => removeImage("main_image")}>
                              <img src="/images/icons/close.svg" />
                            </span>
                          </div>
                        ) : (
                          <div className="img-insert">
                            <label htmlFor={`main-image-${index}`}>
                              <img src="/images/illustrations/img-placeholder.png" />
                              <div className="guide">
                                Drop your files here, or <span>browse</span>
                              </div>
                              <span>JPG, PNG (Max 800x400px - 40mb)</span>
                            </label>
                            <input
                              onChange={(e) =>
                                handleImageUpload(e, "main_image")
                              }
                              id={`main-image-${index}`}
                              name={`main-image-${index}`}
                              type="file"
                              accept="image/jpeg, image/png"
                            />
                          </div>
                        )}
                      </div>
                      <h4 className="hanged">Side Images</h4>
                      <div className="side-images">
                        {variant.images.side_images.length > 0 &&
                          variant.images.side_images.map(
                            (side_image, imgIndex) => (
                              <div className="image" key={imgIndex}>
                                <div className="select">
                                  <img
                                    src={
                                      side_image.preview || side_image.existing
                                    }
                                  />
                                  <span
                                    onClick={() =>
                                      removeImage("side_image", imgIndex)
                                    }
                                  >
                                    <IoClose />
                                  </span>
                                </div>
                              </div>
                            )
                          )}
                        {variant.images.side_images.length < 4 && (
                          <div className="image">
                            <div className="placeholder">
                              <label htmlFor={`side-image-${index}`}>
                                <img src="/images/illustrations/img-placeholder.png" />
                              </label>
                              <input
                                type="file"
                                id={`side-image-${index}`}
                                name={`side-image-${index}`}
                                onChange={(e) =>
                                  handleImageUpload(e, "side_image")
                                }
                                accept="image/jpeg, image/png"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="rodeo-group">
                        <label>Status</label>
                        <div>
                          <RadioLabeled
                            name={`status_${index}`}
                            value="live"
                            checked={variant.status === "live"}
                            label="live"
                            onChange={() => {
                              const updatedVariants = [...variants];
                              updatedVariants[index].status = "live";
                              setVariants(updatedVariants);
                            }}
                          />
                          <RadioLabeled
                            name={`status_${index}`}
                            value="inactive"
                            checked={variant.status === "inactive"}
                            label="Inactive"
                            onChange={() => {
                              const updatedVariants = [...variants];
                              updatedVariants[index].status = "inactive";
                              setVariants(updatedVariants);
                            }}
                          />
                          <RadioLabeled
                            name={`status_${index}`}
                            value="draft"
                            checked={variant.status === "draft"}
                            label="Draft"
                            onChange={() => {
                              const updatedVariants = [...variants];
                              updatedVariants[index].status = "draft";
                              setVariants(updatedVariants);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div>No Variant Added</div>
              )}
              <div className="pagination">
                <div>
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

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
                  Are you sure you want to delete this product?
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
                  {deleting ? <LoaderWithText text="Deleting" /> : " Confirm"}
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

export default UpdateProductPage;
