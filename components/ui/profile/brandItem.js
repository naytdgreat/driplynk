import { useState } from "react";

const BrandItem = (props) => {
  const handleRemoval = () => {
    props.onRemove();
  };
  const [display, setDisplay] = useState(false);
  const toggleDisplay = () => {
    setDisplay(!display);
  };
  const [arrivals, setArrivals] = useState(props.brand.preference.arrivals);
  const [priceDrops, setPriceDrops] = useState(
    props.brand.preference.priceDrops
  );
  const [discountsAndPromo, setDiscountsAndPromo] = useState(
    props.brand.preference.discountsAndPromo
  );
  const toggleArrivals = () => {
    setArrivals(!arrivals);
  };
  const togglePriceDrops = () => {
    setPriceDrops(!priceDrops);
  };
  const toggleDiscountsAndPromo = () => {
    setDiscountsAndPromo(!discountsAndPromo);
  };

  return (
    <div>
      <div className="top">
        <div onClick={toggleDisplay}>
          <img className="info" src="/images/icons/information-diamond.svg" />
          <img className="brand-logo" src={props.brand.logo} alt="Brand Logo" />
          <h4>{props.brand.name}</h4>
        </div>
        <img
          onClick={handleRemoval}
          src="/images/icons/shopping-bag-remove.svg"
        />
      </div>
      {display && (
        <div className="content">
          <div>
            <header>
              <h4>Arrivals</h4>
              <img
                onClick={toggleArrivals}
                src={
                  arrivals
                    ? "/images/icons/toggle-on.png"
                    : "/images/icons/toggle-off.png"
                }
              />
            </header>
            <p>
              Stay informed about the latest drops and releases form the brand.
            </p>
          </div>
          <div>
            <header>
              <h4>Price Drops</h4>
              <img
                onClick={togglePriceDrops}
                src={
                  priceDrops
                    ? "/images/icons/toggle-on.png"
                    : "/images/icons/toggle-off.png"
                }
              />
            </header>
            <p>
              Get reminders for price drops on products from the brand you have
              liked (on your wishlist)
            </p>
          </div>
          <div>
            <header>
              <h4>Discount and Promotions</h4>
              <img
                onClick={toggleDiscountsAndPromo}
                src={
                  discountsAndPromo
                    ? "/images/icons/toggle-on.png"
                    : "/images/icons/toggle-off.png"
                }
              />
            </header>
            <p>
              Receive notifications about special promotions, discounts, and
              exclusive offers.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandItem;
