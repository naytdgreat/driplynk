import api from "@/api/api";
import { trimString } from "@/common/commonFunctions";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useTranslations } from "next-intl";

const OrderItems = ({ orderId }) => {
  const t = useTranslations("orderHistory");
  const dispatch = useDispatch();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrderInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get(`/user/order/${orderId}`);
      const retrievedData = response?.data?.data?.items || {};
      setCartItems(retrievedData);
    } catch (error) {
      return error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderId) {
      // Only fetch if orderId exists
      fetchOrderInfo();
    }
  }, [orderId]); // Add orderId as dependency

  return (
    <>
      <h4 className="tab-header">
        <Link href={`/profile/order-history/${orderId}`}>
          <img src="/images/icons/arrow-left-two.svg" />
        </Link>
        {t("cart")}
      </h4>

      <div
        className="cart-items"
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <div className="group">
          {cartItems.length > 0
            ? cartItems.map((product) => (
                <div key={product.variant_id + product.size}>
                  <div className="thumbnail">
                    <img
                      src={product.images.main_image}
                      alt={product.product_name}
                    />
                  </div>
                  <div className="details">
                    <div className="top">
                      <h4>{trimString(product.product_name, 80)}</h4>
                      <span>({product.quantity})</span>
                    </div>
                    <span>
                      {t("size")} {product.size}
                    </span>
                    {/* <div className="ratings">
                      <span>{product.copiesSold} Sold</span>
                      <div>
                        <img src="/images/icons/full-star.svg" alt="star" />
                        <span>{product.ratings.averageRating}</span>
                      </div>

                      <div>
                        <img src="/images/icons/offline.svg" alt="divider" />
                        <span className="link">
                          {product.ratings.ratingCount} Ratings
                        </span>
                      </div>
                    </div> */}

                    <div className="pricing">
                      <span className="price">
                        ${parseFloat(product.discount_price).toFixed(2)}
                      </span>
                      <span className="old-price">
                        ${parseFloat(product.original_price).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            : t("cartIsEmpty")}
        </div>
      </div>
    </>
  );
};

export default OrderItems;
