"use client";
import { use, useState, useEffect } from "react";
import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";
import Backdrop from "../../../../components/ui/common/backdrop";
import { useForm } from "react-hook-form";
import InputTwo from "../../../../components/ui/forms/inputTwo";
import useCountries from "@/hooks/useCountries";
import { permanentRedirect, redirect, useRouter } from "next/navigation";
import api from "@/api/api";
import { Toast, useToast } from "@/hooks/toast";
import AddAddress from "../../../../components/ui/profile/contents/addAddress";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { BsArrowRight, BsChevronRight } from "react-icons/bs";
import { cleanAndFormat, formatToNumber } from "@/common/commonFunctions";
import { useTranslations } from "next-intl";
import Loader from "../../../../components/ui/loader";

export default function CartPage({ params }) {
  const t = useTranslations("carts");
  const { toasts, addToast, removeToast } = useToast();
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      permanentRedirect("/login"); //if not logged in redirect to login page
    }
  }, [isAuthenticated]);

  const {
    register: register1,
    watch: watch1,
    handleSubmit: handleSubmit1,
    formState: { errors: errors1 },
  } = useForm({
    mode: "onChange",
  });

  const campaignCode = watch1("campaign_code");

  const { id } = use(params);
  const cartId = id;

  const [cart, setCart] = useState({
    name: "",
    items: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const removeProduct = async (itemId, cartId) => {
    try {
      const response = await api.delete(
        `/user/cart-product/${itemId}/${cartId}`
      );
      if (response.data.statusCode === 200) {
        return true;
      }
    } catch (error) {
      return false;
    }
  };

  const changeCartName = async (cartId, name) => {
    const data = { cart_id: parseInt(cartId), name: name };
    try {
      const response = await api.patch(`/user/rename-cart`, data);
      if (response.data.statusCode === 200) {
        return true;
      }
    } catch (error) {
      return false;
    }
  };

  const checkout = async () => {
    const data = {
      cart_id: parseInt(cartId),
      address_name: selectedAddress,
      redirect_url: "https://driplynk.vercel.app/payment-status",
      campaign_code: campaignCode ? campaignCode : null,
    };

    try {
      const response = await api.post(`/user/checkout`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const updateCartItemInfo = async (data) => {
    try {
      const response = await api.patch("/user/cart", data);
      return response.data;
    } catch (error) {
      return error;
    }
  };

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/user/cart/${cartId}`);
      const retrievedCart = response?.data?.data || response?.data || {};

      setCart({
        name: retrievedCart.name || "My Cart",
        items: retrievedCart.items || [],
      });
    } catch (error) {
      setError(error.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cartId) {
      fetchCart();
    }
  }, [cartId]);

  const [cartName, setCartName] = useState(cart.name);
  const [cartItems, setCartItems] = useState(cart.items);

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
    if (removeProduct(itemId, cartId)) {
      const newCartItems = cartItems.filter(
        (prev) => prev.cart_item_id !== itemId
      );
      setCartItems(newCartItems);
      addToast(t("itemRemovedSuccess"), {
        type: "error",
        heading: t("productRemoved"),
      });
    } else {
      addToast(t("unableToRemoveItem"), {
        type: "error",
        heading: t("productRemovalFailed"),
      });
    }
  };

  const decInc = (type, cart_item_id) => {
    const cartItem = cartItems.find(
      (item) => item.cart_item_id === cart_item_id
    );
    const quantity = cartItem.quantity;

    const data = {
      cart_id: parseInt(cartId),
      cart_item_id: cartItem.cart_item_id,
      size: cartItem.size,
      quantity: null,
    };

    if (type === "dec") {
      if (quantity > 1) {
        setCartItems(
          cartItems.map((item) =>
            item.cart_item_id === cart_item_id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
        );
        data.quantity = quantity - 1;
        updateCartItemInfo(data);
      }
    }
    if (type === "inc") {
      setCartItems(
        cartItems.map((item) =>
          item.cart_item_id === cart_item_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      data.quantity = quantity + 1;
      updateCartItemInfo(data);
    }
  };

  const {
    register,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const name = watch("cartName");

  const handleChangeCartName = async () => {
    try {
      const response = await changeCartName(cartId, name);
      if (response) {
        setCartName(name);
        setModalDisplay(!modalDisplay);
      } else {
        addToast(t("failedToRename"), {
          type: "error",
          heading: t("renameFailed"),
        });
      }
    } catch (error) {
      addToast(t("failedToRename"), {
        type: "error",
        heading: t("renameFailed"),
      });
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 0;
  const discountAmount = discount;
  const total = subtotal + deliveryFee - discountAmount;

  const [step, setStep] = useState(1);

  const handleStep = async (type, num = null) => {
    if (type === "next") {
      if (step < 3) {
        setStep(step + 1);
      } else {
        if (!selectedAddress) {
          addToast(t("selectDeliveryAddress"), {
            type: "error",
            heading: t("addressRequired"),
          });
          return;
        }

        setIsCheckingOut(true);
        try {
          const checkoutResponse = await checkout();
          if (checkoutResponse.statusCode === 200) {
            addToast(t("redirectingToCheckout"), {
              type: "success",
            });
            window.location.href = checkoutResponse.data.session_url;
          }
        } catch (error) {
          const errorMessage = error.response?.data?.errors.error;
          addToast(errorMessage, {
            type: "error",
            heading: t("checkoutError"),
          });
        } finally {
          setIsCheckingOut(false);
        }
      }
    } else if (type === "prev") {
      if (step > 1) {
        setStep(step - 1);
      }
    } else if (type === "select") {
      setStep(num);
    }
  };

  const [sideFilter, setSideFilter] = useState(false);
  const toggleSideFilter = () => {
    setSideFilter(!sideFilter);
  };

  const updateAddress = () => {
    setSideFilter(false);
    fetchAddresses();
  };

  const { countries, countriesLoading, countriesError } = useCountries();
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [addresses, setAddresses] = useState([]);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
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
      setError(error.message || t("failedToLoadAddresses"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleAddressChange = (address_name) => {
    setSelectedAddress(address_name);
  };

  const applyCouponCode = async () => {
    try {
      const response = await api.get(`/user/calculate-order-amount`, {
        params: {
          cart_id: cartId,
          campaign_code: campaignCode,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <Link href={`/carts`}>
            <span>{t("carts")}</span>
            <BsChevronRight />
          </Link>
          <Link href={`/carts`}>
            <span>{cartName}</span>
          </Link>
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
              <span className={`text ${step === 1 ? "active" : ""}`}>
                {t("cart")}
              </span>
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
                {t("address")}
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
                {t("payment")}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="cart-div">
        {step === 3 && (
          <div className="addresses">
            <header>
              <h4>{t("paymentMethod")}</h4>
            </header>
            <div className="address-group">
              <div>
                <img src="/images/illustrations/stripe-logo.png" />
                <div>
                  <h4 style={{ marginBottom: "0px" }}>{t("stripe")}</h4>
                </div>
                {/* <input type="radio" name="address" value="stripe" /> */}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="addresses">
            <header>
              <h4>{t("deliveryAddress")}</h4>
            </header>
            <div className="address-group">
              {addresses.length > 0
                ? addresses.map((address) => (
                    <div key={address.address_name}>
                      <img src="/images/icons/location.svg" />
                      <div>
                        <h4>
                          {address.address_name}
                          {address.default === true ? (
                            <span>{t("default")}</span>
                          ) : (
                            ""
                          )}
                        </h4>
                        <p>{`${address.street}, ${address.state}, ${address.zip_code}`}</p>
                      </div>
                      <input
                        type="radio"
                        name="address"
                        value={address.address_name}
                        checked={selectedAddress === address.address_name}
                        onChange={() =>
                          handleAddressChange(address.address_name)
                        }
                      />
                    </div>
                  ))
                : t("noAddressAdded")}
            </div>
            <hr />
            <button onClick={toggleSideFilter}>
              <img src="/images/icons/add.svg" />
              {t("addNewAddress")}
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
                          <h4>{cleanAndFormat(product.product_name)}</h4>
                          <img
                            onClick={() => removeCartItem(product.cart_item_id)}
                            src="/images/icons/close-red.svg"
                            alt="Remove"
                          />
                        </div>
                        <span>
                          {t("size")} {product.size}
                        </span>
                        <div className="ratings">
                          <span>
                            {product.quantity_sold} {t("sold")}
                          </span>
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
                              {product.number_of_ratings} {t("ratings")}
                            </span>
                          </div>
                        </div>

                        <div className="pricing">
                          <span className="price">
                            ${formatToNumber(parseInt(product.price))}
                          </span>
                          <span className="old-price">
                            {/* ${product.oldPrice.toFixed(2)} */}
                          </span>
                        </div>
                        <div className="incdec">
                          <img
                            onClick={() => decInc("dec", product.cart_item_id)}
                            src="/images/icons/minus-gray.svg"
                            alt="decrease"
                          />
                          <span>{product.quantity}</span>
                          <img
                            onClick={() => decInc("inc", product.cart_item_id)}
                            src="/images/icons/plus-gray.svg"
                            alt="increase"
                          />
                        </div>
                      </div>
                    </div>
                  ))
                : t("emptyCart")}
            </div>
          </div>
        )}

        <div className="summary">
          <header>
            <h4>{t("orderInfo")}</h4>
          </header>
          <div className="sum-item">
            <span>{t("subtotal")}:</span>
            <span>${formatToNumber(subtotal)}</span>
          </div>
          <div className="sum-item">
            <span>{t("deliveryFee")}:</span>
            <span>${formatToNumber(deliveryFee)}</span>
          </div>
          <div className="sum-item">
            <span>{t("discountAmount")}:</span>
            <span className="discount">-${formatToNumber(discountAmount)}</span>
          </div>
          <hr />
          <div className="sum-item">
            <span>{t("totalAmount")}:</span>
            <span className="total">${formatToNumber(total)}</span>
          </div>
          <div className="promo-code">
            <div>
              <input
                type="text"
                placeholder={t("promoPlaceholder")}
                {...register1("campaign_code", {})}
              />
              <img src="/images/icons/tag.svg" />
            </div>
            <button
              onClick={() => applyCouponCode()}
              disabled={!watch1("campaign_code")}
            >
              {t("apply")}
            </button>
          </div>
          <button
            disabled={cartItems.length < 1 || isCheckingOut}
            onClick={() => handleStep("next")}
          >
            {step === 3 ? (
              isCheckingOut ? (
                <Loader text={t("processing")} />
              ) : (
                t("checkout")
              )
            ) : (
              t("continue")
            )}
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
                <h4 style={{ marginBottom: "10px" }}>{t("renameCart")}</h4>

                <InputTwo
                  required
                  {...register("cartName", {
                    required: t("cartNameRequired"),
                  })}
                  type="text"
                  placeholder={t("cartNamePlaceholder")}
                />
              </div>
            </div>
            <div className="btn-group">
              <button onClick={toggleEditDisplay}>{t("cancel")}</button>
              <button
                disabled={name !== "" ? false : true}
                onClick={handleChangeCartName}
              >
                {t("continue")}
              </button>
            </div>
          </div>
        </div>
      </div>
      {sideFilter && <AddAddress onClose={() => updateAddress()} />}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
