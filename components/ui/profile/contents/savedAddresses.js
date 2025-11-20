import { useEffect, useState } from "react";
import InputTwo from "../../forms/inputTwo";
import Backdrop from "../../common/backdrop";
import CheckboxWithLabel from "../../forms/checkboxWithLabel";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import AddAddress from "./addAddress";
import api from "@/api/api";
import { CgTrash } from "react-icons/cg";
import { Toast, useToast } from "@/hooks/toast";
import Loader from "../../loader";
import { toBoolean } from "@/common/commonFunctions";
import { GrLocation } from "react-icons/gr";
import { useTranslations } from "next-intl";

const SavedAddresses = () => {
  const t = useTranslations("savedAddress");
  const { toasts, addToast, removeToast } = useToast();
  const { countries, loading, error } = useCountries();
  const [addresses, setAddresses] = useState([]);
  const [sideFilter, setSideFilter] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((address) => toBoolean(address.default) === true)?.id || null
  );

  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const fetchAddresses = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/user/addresses`);
      const retrievedAddresses = response?.data?.data || response?.data || [];

      const addressesArray = Object.entries(retrievedAddresses).map(
        ([address_name, address]) => ({
          address_name,
          ...address,
        })
      );
      const defaultAddr = addressesArray.find(
        (address) => toBoolean(address.default) === true
      );
      setSelectedAddress(defaultAddr?.address_name);
      setAddresses(addressesArray);
    } catch (error) {
      setError(error.message || t("failedToLoadAddresses"));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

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
    setSideFilter(!sideFilter);
  };

  const updateAddress = () => {
    setSideFilter(false);
    fetchAddresses();
  };

  const makeDefault = async (name) => {
    const data = { address_name: name };
    try {
      const response = await api.put("/user/default-address", data);
      if (
        response.data.statusCode === 200 ||
        response.data.statusCode === 201
      ) {
        fetchAddresses();
        addToast(t("addressSetAsDefault"), { type: "success" });
      }
    } catch (error) {
      addToast(t("unableToMakeDefault"), {
        type: "error",
        heading: t("failed"),
      });
    }
  };

  const deleteAddress = async (name) => {
    try {
      // URL encode the name parameter
      const encodedName = encodeURIComponent(name);
      const response = await api.delete(`/user/address/${encodedName}`);
      if (response.data.statusCode === 200) {
        addToast("Address Removed", { type: "error" });
        fetchAddresses();
      }
    } catch (error) {
      addToast(t("unableToRemoveAddress"), {
        type: "error",
      });
    }
  };

  return (
    <>
      <div className="addresses full">
        <h4 className="tab-header">{t("deliveryAddress")}</h4>
        {isLoading && <Loader />}
        {!isLoading && (
          <div className="address-group">
            {addresses.length > 0
              ? addresses.map((address) => (
                  <div key={address.address_name}>
                    <GrLocation />
                    <div>
                      <h4>
                        {address.address_name}
                        {toBoolean(address.default) === true ? (
                          <span>{t("default")}</span>
                        ) : (
                          ""
                        )}

                        <span className="options">
                          {toBoolean(address.default) !== true && (
                            <span
                              onClick={() => makeDefault(address.address_name)}
                            >
                              {t("setAsDefault")}
                            </span>
                          )}
                          <span
                            onClick={() => deleteAddress(address.address_name)}
                            className="delete"
                          >
                            <CgTrash />
                          </span>
                        </span>
                      </h4>
                      <p>{`${address.street}, ${address.state}, ${address.zip_code}`}</p>
                    </div>
                  </div>
                ))
              : t("noAddressAdded")}
          </div>
        )}

        <hr />
        <button onClick={toggleSideFilter}>
          <img src="/images/icons/add.svg" />
          {t("addNewAddress")}
        </button>
      </div>
      {sideFilter && <AddAddress onClose={() => updateAddress()} />}
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default SavedAddresses;
