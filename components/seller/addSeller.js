import api from "@/api/api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../ui/common/backdrop";
import InputTwo from "../ui/forms/inputTwo";
import CheckboxWithLabel from "../ui/forms/checkboxWithLabel";
import "../../src/styles/login.css";
import Loader from "../ui/loader";

const AddSeller = ({ onClose }) => {
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });
  const { countries, countriesLoading, countriesError } = useCountries();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAddressChange = (addressId) => {
    // Update the selectedAddressId state
    setSelectedAddressId(addressId);
    setAddresses(
      addresses.map((a) =>
        a.id === addressId
          ? { ...a, selected: true }
          : { ...a, selected: false }
      )
    );
  };

  const toggleSideFilter = () => {
    onClose();
  };

  const addAddress = async (data) => {
    try {
      setLoading(true);
      const response = await api.put("/user/address", data);
      return response;
    } catch (error) {
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      const addressData = {
        address_name: getValues("address_name"),
        country: getValues("country"),
        state: getValues("state"),
        street: getValues("street"),
        zip_code: getValues("zip_code"),
        default: getValues("default") || false,
      };

      const response = await addAddress(addressData);

      if (response.data.statusCode === 200) {
        addToast("New address added successfully", { type: "success" });
        setTimeout(() => {
          toggleSideFilter();
        }, 1000);
      } else {
        addToast("Unable to add address", {
          type: "error",
          heading: "Failed",
        });
      }
    } catch (error) {
      addToast(error.message || "Failed to add address", {
        type: "error",
        heading: "Error",
      });
    }
  };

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

  return (
    <>
      <div className={`side-filter show`}>
        <Backdrop />
        <div className="filter-container">
          <header>
            <div>
              <h3>Add seller via API</h3>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          <div className="body">
            <form className="signup-form">
              <div className="form-group full">
                <label>Specify API Source</label>
                <div>
                  <select
                    className="two"
                    name="source"
                    {...register("source", { required: "API Source required" })}
                  >
                    <option value="">Select API Source</option>
                    <option value="jade">Jade</option>
                    {/* {countries.map((country) => (
                      <option key={country.countryCode} value={country.name}>
                        {country.name}
                      </option>
                    ))} */}
                  </select>
                </div>
                {errors.source && (
                  <div className="errors">
                    <img src="/images/icons/information-fill.svg" />
                    <span className="error-message">{errors.source}</span>
                  </div>
                )}
              </div>
              <InputTwo
                type="text"
                name="authenticate"
                label="Authenticate"
                placeholder="API key, OAuth token, or other credential"
                errors={errors.address_name}
                width="full"
                {...register("authenticate", {
                  required: "Authenticate field is required",
                })}
              />

              <InputTwo
                type="text"
                name="seller_id"
                label="Seller ID/domain/email"
                placeholder="enter seller ID/domain/email"
                errors={errors.seller_id}
                width="full"
                {...register("seller_id", {
                  required: "Seller ID/domain/email required",
                })}
              />
              <InputTwo
                type="text"
                name="sellerName"
                label="Seller Name"
                placeholder="enter seller name"
                errors={errors.seller_name}
                width="full"
                {...register("seller_name", {
                  required: "Seller name is required",
                })}
              />

              <InputTwo
                type="email"
                name="email"
                label="Email"
                placeholder="enter email address"
                errors={errors.email}
                width="full"
                {...register("email", {
                  required: "Email address is required",
                })}
              />
              <InputTwo
                type="text"
                name="sellerName"
                label="KVK"
                placeholder="kvk"
                errors={errors.kvk}
                width="full"
                {...register("kvk", {
                  required: "KVK is required",
                })}
              />

              <InputTwo
                type="text"
                name="products"
                label="Products"
                placeholder="products"
                errors={errors.kvk}
                width="full"
                {...register("products", {
                  required: "Products is required",
                })}
              />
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
            </form>
          </div>
          <div className="buttons">
            <button
              onClick={handleSubmit}
              disabled={
                loading ||
                Object.keys(errors).length > 0 ||
                !watch("source") ||
                !watch("authenticate") ||
                !watch("seller_id") ||
                !watch("seller_name") ||
                !watch("email") ||
                !watch("kvk") ||
                !watch("products") ||
                !previewUrl
              }
            >
              {loading ? <Loader /> : "Confirm & Add Seller"}
            </button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default AddSeller;
