import api from "@/api/api";
import { useEffect, useState } from "react";
import Backdrop from "../../common/backdrop";
import InputTwo from "../../forms/inputTwo";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import CheckboxWithLabel from "../../forms/checkboxWithLabel";
import { Toast, useToast } from "@/hooks/toast";
import Loader from "../../loader";
import { CgClose } from "react-icons/cg";
import { useTranslations } from "next-intl";

const AddAddress = ({ onClose }) => {
  const t = useTranslations("savedAddress");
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
        addToast(t("newAddressAdded"), { type: "success" });
        setTimeout(() => {
          toggleSideFilter();
        }, 1000);
      } else {
        addToast(t("unableToAddAddress"), {
          type: "error",
          heading: t("failed"),
        });
      }
    } catch (error) {
      addToast(error.message || t("failedToAddAddress"), {
        type: "error",
        heading: t("error"),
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
              <h3>{t("addNewAddress")}</h3>
            </div>
            <CgClose onClick={toggleSideFilter} />
          </header>
          <div className="body">
            <form className="signup-form">
              <InputTwo
                type="text"
                name="address_name"
                label={t("designatedName")}
                placeholder={t("designatedNamePlaceholder")}
                errors={errors.address_name}
                width="full"
                {...register("address_name", {
                  required: t("designatedNameRequired"),
                })}
              />
              <div className="form-group full">
                <label>{t("country")}</label>
                <div>
                  <select
                    className="two"
                    name="country"
                    {...register("country", { required: t("countryRequired") })}
                  >
                    <option value="">{t("selectCountry")}</option>
                    {countries.map((country) => (
                      <option key={country.countryCode} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.country && (
                  <div className="errors">
                    <img src="/images/icons/information-fill.svg" />
                    <span className="error-message">
                      {errors.country.message}
                    </span>
                  </div>
                )}
              </div>

              <InputTwo
                type="text"
                name="state"
                label={t("stateProvinceArea")}
                placeholder={t("statePlaceholder")}
                errors={errors.state}
                width="full"
                {...register("state", {
                  required: t("stateRequired"),
                })}
              />
              <InputTwo
                type="text"
                name="street"
                label={t("street")}
                placeholder={t("streetPlaceholder")}
                errors={errors.street}
                width="full"
                {...register("street", { required: t("streetRequired") })}
              />

              <InputTwo
                type="text"
                name="zip_code"
                label={t("zipCode")}
                placeholder={t("zipCodePlaceholder")}
                errors={errors.zip_code}
                width="full"
                {...register("zip_code")}
              />

              <div className="loggedin-forget">
                <CheckboxWithLabel
                  name="default"
                  label={t("makeDefaultAddress")}
                  {...register("default", {})}
                  errors={errors.default}
                />
              </div>
            </form>
          </div>
          <div className="buttons">
            <button
              onClick={handleSubmit}
              disabled={
                loading ||
                Object.keys(errors).length > 0 ||
                !watch("address_name") ||
                !watch("country") ||
                !watch("state") ||
                !watch("zip_code")
              }
            >
              {loading ? <Loader /> : t("save")}
            </button>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default AddAddress;
