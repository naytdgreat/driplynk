"use client";
import { use, useEffect } from "react";
import { useState } from "react";
import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";
import Backdrop from "../../../../components/ui/common/backdrop";
import { useForm } from "react-hook-form";
import Input from "../../../../components/ui/forms/input";
import CheckboxWithLabel from "../../../../components/ui/forms/checkboxWithLabel";
import SubmitButton from "../../../../components/ui/forms/submitButton";
import InputTwo from "../../../../components/ui/forms/inputTwo";
import useCountries from "@/hooks/useCountries";
import { useRouter } from "next/navigation";

// app/carts/[id]/page.js
export default function CartPage({ params }) {
  const router = useRouter();
  // The id is automatically extracted from the URL
  const { id } = use(params);
  const cartId = id;

  const cartRetrieved = {
    cartName: "Cart 1",
    cartItems: [
      {
        productId: 1,
        productName: "Nike Tech Hoodie",
        copiesSold: "3.3K",
        ratings: {
          averageRating: 4.5,
          ratingCount: "3.6K",
        },
        price: 300.0,
        oldPrice: 440.0,
        qty: 1,
        size: "XL",
        thumbnail: "/images/illustrations/hoodie-sample.png",
      },
      {
        productId: 2,
        productName: "Jordans Air 1",
        copiesSold: "40M",
        ratings: {
          averageRating: 3.7,
          ratingCount: "60K",
        },
        price: 1200.0,
        oldPrice: 2500.0,
        qty: 5,
        size: "XXL",
        thumbnail: "/images/illustrations/black-hoodie.png",
      },
      {
        productId: 3,
        productName: "Pink Friday",
        copiesSold: "40",
        ratings: {
          averageRating: 4.0,
          ratingCount: "150K",
        },
        price: 1350.0,
        oldPrice: 1470.99,
        qty: 9,
        size: "SM",
        thumbnail: "/images/illustrations/pink-hoodie.png",
      },
    ],
  };

  const [cartName, setCartName] = useState(cartRetrieved.cartName);
  const [cartItems, setCartItems] = useState(cartRetrieved.cartItems);
  const [discount, setDiscount] = useState(0);
  const [modalDisplay, setModalDisplay] = useState(false);
  const toggleEditDisplay = () => {
    setModalDisplay(!modalDisplay);
  };

  const removeCartItem = (id) => {
    const newCartItems = cartItems.filter((prev) => prev.productId !== id);
    setCartItems(newCartItems);
  };

  const decInc = (type, productId) => {
    // Find the product by productId if needed in the future
    const product = cartItems.find((item) => item.productId === productId);
    const qty = product.qty;

    if (type === "dec") {
      if (qty > 1) {
        setCartItems(
          cartItems.map((item) =>
            item.productId === productId ? { ...item, qty: item.qty - 1 } : item
          )
        );
      }
    }
    if (type === "inc") {
      setCartItems(
        cartItems.map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + 1 } : item
        )
      );
    }
  };

  const {
    register,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const name = watch("cartName");
  useEffect(() => {}, [name]);

  const changeCartName = () => {
    setCartName(name);
    setModalDisplay(!modalDisplay); //close modal
  };

  // Calculate subtotal, delivery fee, discount, and total dynamically
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const deliveryFee = cartItems.length > 0 ? 20 : 0; // Example: $20 flat fee if cart not empty
  const discountAmount = discount; // You can set discount logic as needed
  const total = subtotal + deliveryFee - discountAmount;

  const [step, setStep] = useState(1);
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

  const handleStep = (type, num = null) => {
    if (type === "next") {
      if (step < 3) {
        setStep(step + 1);
      }
    } else if (type === "prev") {
      if (step > 0) {
        setStep(step - 1);
      }
    } else if (type === "select") {
      setStep(num);
    }
  };

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses.find((address) => address.default === 1)?.id || null
  );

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

  const [sideFilter, setSideFilter] = useState(false);

  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  const {
    register: register1,
    watch: watch1,
    handleSubmit: handleSubmit1,
    formState: { errors: errors1 },
  } = useForm({
    mode: "onChange", // Add this line
  });

  const addAddress = () => {
    console.log("addAddress");
  };

  const { countries, countriesLoading, countriesError } = useCountries();

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span onClick={() => router.push("/carts")}>Carts</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>{cartName}</span>
          </div>
        </div>
      </div>
      <div className="process-flow">
        <div className="container">
          <div className="indicators">
            <div className="step">
              <span
                onClick={() => handleStep("select", 1)}
                className={`num ${step === 1 ? "active" : ""}`}
              >
                1
              </span>
              <span className={`text ${step === 1 ? "active" : ""}`}>Cart</span>
            </div>
            <span className="line"></span>
            <div className="step">
              <span
                onClick={() => handleStep("select", 2)}
                className={`num ${step === 2 ? "active" : ""}`}
              >
                2
              </span>
              <span className={`text ${step === 2 ? "active" : ""}`}>
                Address
              </span>
            </div>
            <span className="line"></span>
            <div className="step">
              <span
                onClick={() => handleStep("select", 3)}
                className={`num ${step === 3 ? "active" : ""}`}
              >
                3
              </span>
              <span className={`text ${step === 3 ? "active" : ""}`}>
                Payment
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="cart-div">
        {step === 3 && (
          <div className="addresses">
            <header>
              <h4>Payment Options</h4>
            </header>
            <div className="address-group">
              <div>
                <img src="/images/illustrations/stripe-logo.png" />
                <div>
                  <h4 style={{ marginBottom: "0px" }}>Stripe</h4>
                </div>
                <input type="radio" name="address" value="stripe" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="addresses">
            <header>
              <h4>Delivery Address</h4>
            </header>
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
        )}

        {step === 1 && (
          <div className="cart-items">
            <header>
              <h4>{cartName}</h4>
              <img
                onClick={toggleEditDisplay}
                src="/images/icons/edit-pen.svg"
              />
            </header>
            <div className="group">
              {cartItems.length > 0
                ? cartItems.map((product) => (
                    <div key={product.productId + product.size}>
                      <div className="thumbnail">
                        <img
                          src={product.thumbnail}
                          alt={product.productName}
                        />
                      </div>
                      <div className="details">
                        <div className="top">
                          <h4>{product.productName}</h4>
                          <img
                            onClick={() => removeCartItem(product.productId)}
                            src="/images/icons/close-red.svg"
                            alt="Remove"
                          />
                        </div>
                        <span>SIZE {product.size}</span>
                        <div className="ratings">
                          <span>{product.copiesSold} Sold</span>
                          <div>
                            <img src="/images/icons/full-star.svg" alt="star" />
                            <span>{product.ratings.averageRating}</span>
                          </div>

                          <div>
                            <img
                              src="/images/icons/offline.svg"
                              alt="divider"
                            />
                            <span className="link">
                              {product.ratings.ratingCount} Ratings
                            </span>
                          </div>
                        </div>

                        <div className="pricing">
                          <span className="price">
                            ${product.price.toFixed(2)}
                          </span>
                          <span className="old-price">
                            ${product.oldPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="incdec">
                          <img
                            onClick={() => decInc("dec", product.productId)}
                            src="/images/icons/minus-gray.svg"
                            alt="decrease"
                          />
                          <span>{product.qty}</span>
                          <img
                            onClick={() => decInc("inc", product.productId)}
                            src="/images/icons/plus-gray.svg"
                            alt="increase"
                          />
                        </div>
                      </div>
                    </div>
                  ))
                : "Cart is empty"}
            </div>
          </div>
        )}

        <div className="summary">
          <header>
            <h4>Order Information</h4>
          </header>
          <div className="sum-item">
            <span>Subtotal Product:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="sum-item">
            <span>Delivery Fee:</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="sum-item">
            <span>Discount Amount:</span>
            <span className="discount">-${discountAmount.toFixed(2)}</span>
          </div>
          <hr />
          <div className="sum-item">
            <span>Total Amount:</span>
            <span className="total">${total.toFixed(2)}</span>
          </div>
          <div className="promo-code">
            <div>
              <input
                type="text"
                placeholder="Add promo code (optional)"
                onChange={(e) => {
                  // Example: set a fixed discount if promo code is "SAVE10"
                  if (e.target.value === "SAVE10") setDiscount(10);
                  else setDiscount(0);
                }}
              />
              <img src="/images/icons/tag.svg" />
            </div>
            <button
              onClick={() => {
                // Example: set a fixed discount if promo code is "SAVE10"
                // Already handled in onChange above
              }}
            >
              Apply
            </button>
          </div>
          <button
            disabled={cartItems.length < 1}
            onClick={() => handleStep("next")}
          >
            Continue
          </button>
        </div>
      </div>
      <div className={`cart-remove ${modalDisplay ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div className="body">
              <div className="rename">
                <img src="/images/icons/edit-blue.svg" />
                <h4>Rename Cart</h4>
                <input
                  required
                  {...register("cartName", {
                    required: "cart name is required",
                  })}
                  type="text"
                  placeholder="enter cart name"
                />
              </div>
            </div>
            <div className="btn-group">
              <button onClick={toggleEditDisplay}>Cancel</button>
              <button
                disabled={name !== "" ? false : true}
                onClick={changeCartName}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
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
                label="Designate Name"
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
    </div>
  );
}
