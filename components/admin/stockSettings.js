import api from "@/api/api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Toast, useToast } from "@/hooks/toast";
import Backdrop from "../ui/common/backdrop";
import InputTwo from "../ui/forms/inputTwo";
import Progress from "../ui/common/progress";
import "../../src/styles/login.css";

const StockSettings = ({ onClose }) => {
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    getValues,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stockSettings, setStockSettings] = useState([]);
  const [formFields, setFormFields] = useState([]);

  const toggleSideFilter = () => {
    onClose();
  };

  const fetchStockSettings = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/dashboard/thresholds`, {});
      const retrievedData = response?.data?.data || [];
      setStockSettings(retrievedData);
    } catch (error) {
      console.error("Failed to fetch stock settings:", error);
      setError("Failed to load stock settings");
      addToast("Failed to load stock settings", {
        type: "error",
        heading: "Error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockSettings();
  }, []);

  useEffect(() => {
    if (stockSettings.length > 0) {
      const fields = stockSettings.map((stock) => ({
        id: stock.id,
        name: stock.name.toLowerCase(),
        start: stock.min_value,
        stop: stock.max_value,
      }));
      setFormFields(fields);

      // Set form values for each stock type
      fields.forEach((field) => {
        setValue(`${field.name}Start`, field.start);
        setValue(`${field.name}Stop`, field.stop);
      });
    }
  }, [stockSettings, setValue]);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const formData = getValues();

      // Prepare data for API call
      const updateData = stockSettings.map((stock) => {
        const stockName = stock.name.toLowerCase();
        return {
          id: stock.id,
          min_value: formData[`${stockName}Start`],
          max_value: formData[`${stockName}Stop`],
        };
      });

      // Update each threshold sequentially
      const results = [];
      for (const item of updateData) {
        try {
          const response = await api.patch(`/dashboard/threshold`, item);
          results.push({
            success: true,
            data: response.data,
            item: item,
          });
        } catch (error) {
          results.push({
            success: false,
            error: error.message,
            item: item,
          });
        }
      }

      // Check results
      const failedUpdates = results.filter((result) => !result.success);

      if (failedUpdates.length === 0) {
        addToast("All stock settings updated successfully", {
          type: "success",
        });
        setTimeout(() => {
          toggleSideFilter();
        }, 1000);
      } else {
        const errorMessage =
          failedUpdates.length === updateData.length
            ? "Failed to update any stock settings"
            : `Updated ${results.length - failedUpdates.length} of ${
                updateData.length
              } settings. ${failedUpdates.length} failed.`;

        addToast(errorMessage, {
          type: "error",
          heading: "Partial Update",
        });

        // Log detailed errors for debugging
        console.error("Failed updates:", failedUpdates);
      }
    } catch (error) {
      addToast(error.message || "Failed to update stock settings", {
        type: "error",
        heading: "Error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Calculate progress width for visual representation
  const calculateProgressWidth = (min, max) => {
    if (min === 0 && max === 0) return 0;
    return ((max - min) / 100) * 100;
  };

  // Get progress color based on stock type
  const getProgressColor = (stockName) => {
    switch (stockName.toLowerCase()) {
      case "high":
        return "rgba(31, 193, 107, 1)";
      case "limited":
        return "rgba(255, 132, 71, 1)";
      case "low":
        return "rgba(251, 55, 72, 1)";
      default:
        return "rgba(31, 193, 107, 1)";
    }
  };

  // Check if form is valid for submission
  const isFormValid = () => {
    if (loading || stockSettings.length === 0) return false;

    const formData = getValues();
    return formFields.every((field) => {
      const startValue = formData[`${field.name}Start`];
      const stopValue = formData[`${field.name}Stop`];
      return (
        startValue !== undefined &&
        startValue !== null &&
        startValue !== "" &&
        stopValue !== undefined &&
        stopValue !== null &&
        stopValue !== ""
      );
    });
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
            {loading ? (
              <div>Loading stock settings...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : (
              <form className="signup-form">
                {stockSettings.map((stock) => {
                  const stockName = stock.name.toLowerCase();
                  const progressWidth = calculateProgressWidth(
                    stock.min_value,
                    stock.max_value
                  );

                  return (
                    <div key={stock.id} className="stockset">
                      <span>
                        {stock.name} Stock: {stock.min_value}% to{" "}
                        {stock.max_value ? stock.max_value : 100}%
                      </span>
                      <div className="stock-level">
                        <span>
                          {stock.min_value}% - {stock.max_value}%
                        </span>
                        <span> {stock.name}</span>
                      </div>
                      <Progress
                        progressBg="rgba(225, 228, 234, 1)"
                        progressColor={getProgressColor(stockName)}
                        width={progressWidth.toString()}
                      />
                      <div className="inputs">
                        <InputTwo
                          type="number"
                          name={`${stockName}Start`}
                          label="Start Percentage"
                          placeholder="start"
                          errors={errors[`${stockName}Start`]}
                          width="half"
                          {...register(`${stockName}Start`, {
                            required: "This field is required",
                            valueAsNumber: true,
                            min: { value: 0, message: "Minimum value is 0" },
                            max: {
                              value: 100,
                              message: "Maximum value is 100",
                            },
                            validate: (value) => {
                              const stopValue = getValues()[`${stockName}Stop`];
                              if (
                                stopValue !== undefined &&
                                value > stopValue
                              ) {
                                return "Start value cannot be greater than stop value";
                              }
                              return true;
                            },
                          })}
                        />

                        <InputTwo
                          type="number"
                          name={`${stockName}Stop`}
                          label="Stop Percentage"
                          placeholder="stop"
                          errors={errors[`${stockName}Stop`]}
                          width="half"
                          {...register(`${stockName}Stop`, {
                            required: "This field is required",
                            valueAsNumber: true,
                            min: { value: 0, message: "Minimum value is 0" },
                            max: {
                              value: 100,
                              message: "Maximum value is 100",
                            },
                            validate: (value) => {
                              const startValue =
                                getValues()[`${stockName}Start`];
                              if (
                                startValue !== undefined &&
                                value < startValue
                              ) {
                                return "Stop value cannot be less than start value";
                              }
                              return true;
                            },
                          })}
                        />
                      </div>
                    </div>
                  );
                })}
              </form>
            )}
          </div>
          <div className="buttons">
            <button
              onClick={handleSubmit}
              disabled={!isFormValid() || Object.keys(errors).length > 0}
            >
              {loading ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default StockSettings;
