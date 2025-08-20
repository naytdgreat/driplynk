import api from "@/api/api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../ui/common/backdrop";
import InputTwo from "../ui/forms/inputTwo";
import CheckboxWithLabel from "../ui/forms/checkboxWithLabel";
import "../../src/styles/login.css";
import Progress from "../ui/common/progress";

const StockSettings = ({ onClose }) => {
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
              <h3>Stock Settings</h3>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          <div className="body">
            <form className="signup-form">
              <div className="stockset">
                <span>High Stock: 100% to 65%</span>
                <div className="stock-level">
                  <span>65% - 100%</span>
                  <span>High</span>
                </div>
                <Progress
                  progressBg="rgba(225, 228, 234, 1)"
                  progressColor={"rgba(31, 193, 107, 1)"}
                  width={"100"}
                />
                <div className="inputs">
                  <InputTwo
                    type="number"
                    name="highStart"
                    label="Start Percentage"
                    placeholder="start"
                    errors={errors.highStart}
                    width="half"
                    {...register("highStart", {
                      required: "This field is required",
                    })}
                  />

                  <InputTwo
                    type="number"
                    name="highStop"
                    label="Stop Percentage"
                    placeholder="stop"
                    errors={errors.highStop}
                    width="half"
                    {...register("highStop", {
                      required: "This field is required",
                    })}
                  />
                </div>
              </div>
              <div className="stockset">
                <span>Limited Stock: 65% - 30%</span>
                <div className="stock-level">
                  <span>65% - 30%</span>
                  <span>Limited</span>
                </div>
                <Progress
                  progressBg="rgba(225, 228, 234, 1)"
                  progressColor={"rgba(255, 132, 71, 1)"}
                  width={"60"}
                />
                <div className="inputs">
                  <InputTwo
                    type="number"
                    name="limitedStart"
                    label="Start Percentage"
                    placeholder="start"
                    errors={errors.limitedStart}
                    width="half"
                    {...register("limitedStart", {
                      required: "This field is required",
                    })}
                  />

                  <InputTwo
                    type="number"
                    name="limitedStop"
                    label="Stop Percentage"
                    placeholder="stop"
                    errors={errors.highStop}
                    width="half"
                    {...register("limitedStop", {
                      required: "This field is required",
                    })}
                  />
                </div>
              </div>
              <div className="stockset">
                <span>Low Stock: 30% to 0%</span>
                <div className="stock-level">
                  <span>30% - 0%</span>
                  <span>Low</span>
                </div>
                <Progress
                  progressBg="rgba(225, 228, 234, 1)"
                  progressColor={"rgba(251, 55, 72, 1)"}
                  width={"15"}
                />
                <div className="inputs">
                  <InputTwo
                    type="number"
                    name="lowStart"
                    label="Start Percentage"
                    placeholder="start"
                    errors={errors.lowStart}
                    width="half"
                    {...register("lowStart", {
                      required: "This field is required",
                    })}
                  />

                  <InputTwo
                    type="number"
                    name="lowStop"
                    label="Stop Percentage"
                    placeholder="stop"
                    errors={errors.lowStop}
                    width="half"
                    {...register("lowStop", {
                      required: "This field is required",
                    })}
                  />
                </div>
              </div>
            </form>
          </div>
          <div className="buttons">
            <button
              onClick={handleSubmit}
              disabled={
                loading ||
                Object.keys(errors).length > 0 ||
                !watch("highStart") ||
                !watch("highStop") ||
                !watch("limitedStart") ||
                !watch("limitedStop") ||
                !watch("lowStart") ||
                !watch("lowStop")
              }
            >
              {loading ? "Loading..." : "Confirm & Add Seller"}
            </button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default StockSettings;
