"use client";
import { use, useState, useEffect } from "react";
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
import api from "@/api/api";
import { Toast, useToast } from "@/hooks/toast";

// app/carts/[id]/page.js
const removeProduct = async (itemId, cartId) => {
  try {
    const response = await api.delete(`/user/cart-product/${itemId}/${cartId}`);
    if (response.data.data.statusCode === 200) {
      return true;
    }
  } catch (error) {
    console.error("Failed remove Item", error);
    return false;
  }
};

export default function CartPage({ params }) {
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const { id } = use(params); // Unwrap params promise using use(params)
  const cartId = id;

  // Initialize cart state properly
  const [cart, setCart] = useState({
    name: "",
    items: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/user/cart/${cartId}`);

      // Handle different response structures
      const retrievedCart = response?.data?.data || response?.data || {};

      setCart({
        name: retrievedCart.name || "My Cart",
        items: retrievedCart.items || [],
      });
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setError(error.message || "Failed to load cart");
      // Optionally redirect or show error message
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cartId) {
      fetchCart();
    }
  }, [cartId]); // Added cartId as dependency

  // Initialize derived states with safe defaults
  const [cartName, setCartName] = useState(cart.name);
  const [cartItems, setCartItems] = useState(cart.items);

  // Update local states when cart data loads
  useEffect(() => {
    setCartName(cart.name);
    setCartItems(cart.items);
  }, [cart]);

  const [discount, setDiscount] = useState(0);
  const [modalDisplay, setModalDisplay] = useState(false);
  const toggleEditDisplay = () => {
    setModalDisplay(!modalDisplay);
  };

  const removeCartItem = (itemId) => {
    //remove
    //removeProduct();
    if (removeProduct(itemId, cartId)) {
      const newCartItems = cartItems.filter(
        (prev) => prev.product_id !== productId
      );
      setCartItems(newCartItems);
      addToast(`Item removed from cart`, {
        type: "error",
        heading: "Product Removed",
      });
    } else {
      addToast(`Unable to remove Item from cart. Try again.`, {
        type: "error",
        heading: "Product Removal failed",
      });
    }
  };

  const decInc = (type, product_id) => {
    // Find the product by product_id if needed in the future
    const product = cartItems.find((item) => item.product_id === product_id);
    const quantity = product.quantity;

    if (type === "dec") {
      if (quantity > 1) {
        setCartItems(
          cartItems.map((item) =>
            item.product_id === product_id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        );
      }
    }
    if (type === "inc") {
      setCartItems(
        cartItems.map((item) =>
          item.product_id === product_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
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
    (sum, item) => sum + item.price * item.quantity,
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
                    <div key={product.product_id + product.size}>
                      <div className="thumbnail">
                        <img
                          src={product.images.main_image}
                          alt={product.product_name}
                        />
                      </div>
                      <div className="details">
                        <div className="top">
                          <h4>{product.product_name}</h4>
                          <img
                            onClick={() => removeCartItem(product.cart_item_id)}
                            src="/images/icons/close-red.svg"
                            alt="Remove"
                          />
                        </div>
                        <span>SIZE {product.size}</span>
                        <div className="ratings">
                          <span>{product.quantity_sold} Sold</span>
                          <div>
                            <img src="/images/icons/full-star.svg" alt="star" />
                            <span>{product.star_rating}</span>
                          </div>

                          <div>
                            <img
                              src="/images/icons/offline.svg"
                              alt="divider"
                            />
                            <span className="link">
                              {product.number_of_ratings} Ratings
                            </span>
                          </div>
                        </div>

                        <div className="pricing">
                          <span className="price">
                            ${parseInt(product.price).toFixed(2)}
                          </span>
                          <span className="old-price">
                            {/* ${product.oldPrice.toFixed(2)} */}
                          </span>
                        </div>
                        <div className="incdec">
                          <img
                            onClick={() => decInc("dec", product.product_id)}
                            src="/images/icons/minus-gray.svg"
                            alt="decrease"
                          />
                          <span>{product.quantity}</span>
                          <img
                            onClick={() => decInc("inc", product.product_id)}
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
                <h4 style={{ marginBottom: "10px" }}>Rename Cart</h4>

                <InputTwo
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
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
