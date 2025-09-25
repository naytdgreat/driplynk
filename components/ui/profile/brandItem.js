import api from "@/api/api";
import { useState } from "react";
import { HiInformationCircle } from "react-icons/hi2";
import {
  PiToggleLeftFill,
  PiToggleLeftThin,
  PiToggleRightFill,
} from "react-icons/pi";
import { TbShoppingBagX } from "react-icons/tb";
import { Toast, useToast } from "@/hooks/toast";

const BrandItem = ({ brand, onRemove }) => {
  const { toasts, addToast, removeToast } = useToast();
  const handleRemoval = () => {
    onRemove();
  };
  const [display, setDisplay] = useState(false);
  const toggleDisplay = () => {
    setDisplay(!display);
  };
  const [arrivals, setArrivals] = useState(brand.alert_arrivals);
  const [priceDrops, setPriceDrops] = useState(brand.alert_price_drops);
  const [discountsAndPromo, setDiscountsAndPromo] = useState(
    brand.alert_discount
  );

  const updateAlerts = async (data, id) => {
    try {
      const response = await api.patch(
        `/user/favorite-brand-alert/${id}`,
        data
      );
      //
      if (response.data.statusCode === 200) {
        addToast(`Updated!`, {
          type: "success",
        });
      } else {
        addToast(`Update Failed!`, {
          type: "error",
        });
      }
    } catch (error) {
      //throw error; // Throw error to be caught in onSubmit
    }
  };

  const toggleArrivals = () => {
    setArrivals(!arrivals);
    const data = {
      arrivals_alert: !arrivals,
      price_drops_alert: priceDrops ? true : false,
      discount_alert: discountsAndPromo ? true : false,
    };
    //update values using data values
    updateAlerts(data, brand.id);
  };
  const togglePriceDrops = () => {
    setPriceDrops(!priceDrops);
    const data = {
      arrivals_alert: arrivals ? true : false,
      price_drops_alert: !priceDrops,
      discount_alert: discountsAndPromo ? true : false,
    };
    //update values using data values
    updateAlerts(data, brand.id);
  };
  const toggleDiscountsAndPromo = () => {
    setDiscountsAndPromo(!discountsAndPromo);
    const data = {
      arrivals_alert: arrivals ? true : false,
      price_drops_alert: priceDrops ? true : false,
      discount_alert: !discountsAndPromo,
    };
    //update values using data values
    updateAlerts(data, brand.id);
  };

  return (
    <>
      <div>
        <div className="top">
          <div onClick={toggleDisplay}>
            <HiInformationCircle />
            <img
              className="brand-logo"
              src={
                brand.avatar ? brand.avatar : "/images/illustrations/avatar.png"
              }
              alt="Brand Logo"
            />
            <h4>{brand.name ? brand.name : `Seller ${brand.id}`}</h4>
          </div>
          <TbShoppingBagX onClick={handleRemoval} />
        </div>
        {display && (
          <div className="content">
            <div>
              <header>
                <h4>Arrivals</h4>
                {arrivals ? (
                  <PiToggleRightFill
                    style={{ color: "blue" }}
                    onClick={toggleArrivals}
                  />
                ) : (
                  <PiToggleLeftFill
                    style={{ color: "#eeeeee" }}
                    onClick={toggleArrivals}
                  />
                )}
              </header>
              <p>
                Stay informed about the latest drops and releases form the
                brand.
              </p>
            </div>
            <div>
              <header>
                <h4>Price Drops</h4>
                {priceDrops ? (
                  <PiToggleRightFill
                    style={{ color: "blue" }}
                    onClick={togglePriceDrops}
                  />
                ) : (
                  <PiToggleLeftFill
                    style={{ color: "#eeeeee" }}
                    onClick={togglePriceDrops}
                  />
                )}
              </header>
              <p>
                Get reminders for price drops on products from the brand you
                have liked (on your wishlist)
              </p>
            </div>
            <div>
              <header>
                <h4>Discount and Promotions</h4>
                {discountsAndPromo ? (
                  <PiToggleRightFill
                    style={{ color: "blue" }}
                    onClick={toggleDiscountsAndPromo}
                  />
                ) : (
                  <PiToggleLeftFill
                    style={{ color: "#eeeeee" }}
                    onClick={toggleDiscountsAndPromo}
                  />
                )}
              </header>
              <p>
                Receive notifications about special promotions, discounts, and
                exclusive offers.
              </p>
            </div>
          </div>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
};

export default BrandItem;
