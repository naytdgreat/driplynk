"use client";
import { useState } from "react";
import Navigation from "../../../../components/ui/common/navigation/navigation";
import "../../../../src/styles/styles.css";

// app/carts/[id]/page.tsx
export default function CartPage({ params }) {
  // The id is automatically extracted from the URL
  const cartId = params.id;

  const cartRetrieved = [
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
      productId: 2,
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
  ];
  const [cartItems, setCartItems] = useState(cartRetrieved);

  const [discount, setDiscount] = useState(0.0);

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span>Carts</span>
            <img src="/images/icons/arrow-right.svg" />
          </div>
          <div>
            <span>Cart 1</span>
          </div>
        </div>
      </div>
      <div className="cart-div">
        <div className="cart-items">
          <header>
            <h4>Cart 1</h4> <img src="/images/icons/edit-pen.svg" />
          </header>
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
                        <img src="/images/icons/close-red.svg" alt="Remove" />
                      </div>
                      <span>SIZE {product.size}</span>
                      <div className="ratings">
                        <span>{product.copiesSold} Sold</span>
                        <img src="/images/icons/full-star.svg" alt="star" />
                        <div>
                          <span>{product.ratings.averageRating}</span>
                          <img src="/images/icons/offline.svg" alt="divider" />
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
                          src="/images/icons/minus-gray.svg"
                          alt="decrease"
                        />
                        <span>{product.qty}</span>
                        <img src="/images/icons/plus-gray.svg" alt="increase" />
                      </div>
                    </div>
                  </div>
                ))
              : "Cart is empty"}
          </div>
        </div>
        <div className="summary">
          <header>
            <h4>Order Information</h4>
          </header>
        </div>
      </div>

      <p>Viewing cart with ID: {cartId}</p>
      {/* Display cart details here */}
    </div>
  );
}
