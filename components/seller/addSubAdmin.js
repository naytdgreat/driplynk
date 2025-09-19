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

const AddSubAdmin = ({ onClose, onSuccess }) => {
  const { toasts, addToast, removeToast } = useToast();
  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const toggleSideFilter = () => {
    onClose();
  };

  const handleSuccess = () => {
    onSuccess();
  };

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addAddress = async (data) => {
    try {
      setLoading(true);
      const response = await api.post("/dashboard/sub-admin", data);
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
      const adminData = {
        email: getValues("email"),
        name: getValues("name"),
        password: getValues("password"),
      };

      const response = await addAddress(adminData);

      if (response.data.statusCode === 201) {
        addToast("New Sub-Admin added successfully", { type: "success" });
        setTimeout(() => {
          handleSuccess();
        }, 1000);
      } else {
        addToast("Unable to add Sub-Admin", {
          type: "error",
          heading: "Failed",
        });
      }
    } catch (error) {
      addToast(error.message || "Failed to add Sub-Admin", {
        type: "error",
        heading: "Error",
      });
    }
  };

  return (
    <>
      <div className={`side-filter show`}>
        <Backdrop />
        <div className="filter-container">
          <header>
            <div>
              <h3>Create Sub-Admin</h3>
            </div>
            <img
              onClick={toggleSideFilter}
              src="/images/icons/close.svg"
              alt="close"
            />
          </header>
          <div className="body">
            <form className="signup-form">
              <InputTwo
                type="text"
                name="email"
                label="Email"
                placeholder="enter email"
                errors={errors.email}
                width="full"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                  },
                })}
              />

              <InputTwo
                type="text"
                name="name"
                label="Name"
                placeholder="enter name"
                errors={errors.name}
                width="full"
                {...register("name", {
                  required: "Name is required",
                })}
              />
              <InputTwo
                type="password"
                name="password"
                label="Password"
                placeholder="enter password"
                errors={errors.password}
                width="full"
                {...register("password", {
                  required: "Password is required",
                  validate: {
                    minLength: (value) =>
                      value.length >= 8 ||
                      "Password must be at least 8 characters",
                    hasUppercase: (value) =>
                      /[A-Z]/.test(value) ||
                      "Password must contain at least one uppercase letter",
                    hasNumber: (value) =>
                      /[0-9]/.test(value) ||
                      "Password must contain at least one number",
                  },
                })}
              />
            </form>
          </div>
          <div className="buttons">
            <button
              onClick={handleSubmit}
              disabled={
                loading ||
                Object.keys(errors).length > 0 ||
                !watch("email") ||
                !watch("name") ||
                !watch("password")
              }
            >
              {loading ? <Loader /> : "Create Sub-Admin"}
            </button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default AddSubAdmin;
