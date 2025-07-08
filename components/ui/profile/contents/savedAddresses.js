import { useState } from "react";
import InputTwo from "../../forms/inputTwo";
import Backdrop from "../../common/backdrop";
import CheckboxWithLabel from "../../forms/checkboxWithLabel";
import { useForm } from "react-hook-form";
import useCountries from "@/hooks/useCountries";

const SavedAddresses = () => {
  const { countries, loading, error } = useCountries();
  const retrievedAddresses = [
    {
      id: 1,
      default: 1,
      country: "Nigeria",
      type: "Home",
      state: "Plateau",
      street: "Area F Block 71",
      zipCode: "900103 AH",
    },
    {
      id: 2,
      default: 0,
      country: "Nigeria",
      type: "Office",
      state: "Abuja",
      street: "Tafawa Balewa street Area 8",
      zipCode: "903784",
    },
    {
      id: 3,
      default: 0,
      country: "Nigeria",
      type: "Home",
      state: "Plateau",
      street: "Gelanton Avenue, Opposite British America",
      zipCode: "564784",
    },
  ];
  const [addresses, setAddresses] = useState(retrievedAddresses);
  const [sideFilter, setSideFilter] = useState(false);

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

  return (
    <>
      <div className="addresses full">
        <h4 className="tab-header">Delivery Address</h4>
        <div className="address-group">
          {addresses.length > 0
            ? addresses.map((address) => (
                <div key={address.id}>
                  <img src="/images/icons/location.svg" />
                  <div>
                    <h4>
                      {address.type}
                      {address.default === 1 ? <span>Default</span> : ""}
                    </h4>
                    <p>{`${address.street}, ${address.state}, ${address.zipCode}`}</p>
                  </div>
                  <input
                    type="radio"
                    name="address"
                    value={address.id}
                    checked={selectedAddressId === address.id} // Check based on selectedAddressId
                    onChange={() => handleAddressChange(address.id)}
                  />
                </div>
              ))
            : "No address added"}
        </div>
        <hr />
        <button onClick={toggleSideFilter}>
          <img src="/images/icons/add.svg" />
          Add New Address
        </button>
      </div>
      <div className={`side-filter ${sideFilter ? "show" : ""}`}>
        <Backdrop />
        <div className="filter-container">
          <header>
            <div>
              <h3>Add New Address</h3>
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
                name="designateName"
                label="Designate name"
                placeholder="enter state/province/area"
                errors={errors.state}
                width="full"
                {...register("designateName", {
                  required: "designate name is required",
                })}
              />
              <div className="form-group full">
                <label>Country</label>
                <div>
                  <select
                    className="two"
                    name="countries"
                    {...register("countries", { required: "Country required" })}
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country.countryCode}>{country.name}</option>
                    ))}
                  </select>
                </div>
                {countries.error && (
                  <div className="errors">
                    <img src="/images/icons/information-fill.svg" />
                    <span className="error-message">{errors.message}</span>
                  </div>
                )}
              </div>

              <InputTwo
                type="text"
                name="state"
                label="State/province/area"
                placeholder="enter state/province/area"
                errors={errors.state}
                width="full"
                {...register("state", {
                  required: "state/province/area is required",
                })}
              />
              <InputTwo
                type="text"
                name="street"
                label="Street"
                placeholder="enter street"
                errors={errors.street}
                width="full"
                {...register("street", { required: "Street is required" })}
              />

              <InputTwo
                type="text"
                name="zipCode"
                label="Zip Code"
                placeholder="enter Zip Code"
                errors={errors.zipCode}
                width="full"
                {...register("zipCode")}
              />

              <div className="loggedin-forget">
                <CheckboxWithLabel
                  name="defaultAddress"
                  label="Make this my default address"
                  {...register("defaultAddress", {})}
                  errors={errors.defaultAddress}
                />
              </div>
            </form>
          </div>
          <div className="buttons">
            <button
              disabled={
                Object.keys(errors).length > 0 ||
                !watch("countries") ||
                !watch("state") ||
                !watch("street")
              }
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SavedAddresses;
