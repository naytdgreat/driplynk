import { setActiveOrderHistoryPage } from "@/redux/actions/uiActions";
import {
  selectActiveOrderHistoryPage,
  selectActiveOrder,
} from "@/redux/selectors/uiSelectors";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const OrderItems = () => {
  const dispatch = useDispatch();

  const handleBack = () => {
    // Logic to handle going back to the order history page
    dispatch(setActiveOrderHistoryPage("orderInfo"));
  };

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

  const [cartItems, setCartItems] = useState(cartRetrieved.cartItems);
  return (
    <>
      <h4 className="tab-header">
        <img
          onClick={() => handleBack()}
          src="/images/icons/arrow-left-two.svg"
        />
        Order Information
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
                <div key={product.productId + product.size}>
                  <div className="thumbnail">
                    <img src={product.thumbnail} alt={product.productName} />
                  </div>
                  <div className="details">
                    <div className="top">
                      <h4>{product.productName}</h4>
                      <span>({product.qty})</span>
                    </div>
                    <span>SIZE {product.size}</span>
                    <div className="ratings">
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
                    </div>

                    <div className="pricing">
                      <span className="price">${product.price.toFixed(2)}</span>
                      <span className="old-price">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            : "Cart is empty"}
        </div>
      </div>
    </>
  );
};

export default OrderItems;
