import { useEffect, useState } from "react";
import InputTwo from "../../forms/inputTwo";
import Backdrop from "../../common/backdrop";
import CheckboxWithLabel from "../../forms/checkboxWithLabel";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";
import AddAddress from "./addAddress";
import api from "@/api/api";

const SavedAddresses = () => {
  const { countries, loading, error } = useCountries();
  const [addresses, setAddresses] = useState([]);
  const [sideFilter, setSideFilter] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((address) => address.default === 1)?.id || null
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
        (address) => address.default === true
      );
      setSelectedAddress(defaultAddr?.address_name);
      setAddresses(addressesArray);
    } catch (error) {
      console.error("Failed to fetch addresses:", error);
      setError(error.message || "Failed to load addresses");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);
  console.log(addresses);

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

  return (
    <>
      <div className="addresses full">
        <h4 className="tab-header">Delivery Address</h4>
        {isLoading && <div>Loading</div>}
        {!isLoading && (
          <div className="address-group">
            {addresses.length > 0
              ? addresses.map((address) => (
                  <div key={address.address_name}>
                    <img src="/images/icons/location.svg" />
                    <div>
                      <h4>
                        {address.address_name}
                        {address.default === true ? <span>Default</span> : ""}
                      </h4>
                      <p>{`${address.street}, ${address.state}, ${address.zip_code}`}</p>
                    </div>
                  </div>
                ))
              : "No address added"}
          </div>
        )}

        <hr />
        <button onClick={toggleSideFilter}>
          <img src="/images/icons/add.svg" />
          Add New Address
        </button>
      </div>
      {sideFilter && <AddAddress onClose={() => updateAddress()} />}
    </>
  );
};

export default SavedAddresses;
