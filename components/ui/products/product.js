"use client";
import { useState } from "react";

const Product = (props) => {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const handleLike = () => {
    setLiked(liked ? false : true);
    if (liked) {
      //change ui to liked
    } else {
    }
  };

  const handleAddToCart = () => {
    setAdded(added ? false : true);
    if (added) {
      //change ui to liked
    } else {
    }
  };

  return (
    <div className="product">
      <div className="illustration">
        <img
          src="/images/illustrations/hoodie-sample.png"
          alt="product-image"
        />
        <div className="top-info">
          <span className="type">Just in</span>
          <span onClick={handleLike} className="like">
            <img
              src={
                liked
                  ? "/images/icons/heart-fill.svg"
                  : "/images/icons/heart-line.svg"
              }
            />
          </span>
        </div>
      </div>
      <div className="details">
        <span>Nike</span>
        <div>
          <div>
            <h4>Nike Tech Hoodie</h4>
            <span className="price">$300.00</span>
            <span className="old-price">$300.00</span>
          </div>
          <span
            onClick={handleAddToCart}
            className={`to-cart ${added ? "liked" : ""}`}
          >
            <img
              src={
                added
                  ? `/images/icons/shopping-cart-remove.svg`
                  : `/images/icons/shopping-cart-add.svg`
              }
              alt="add to cart"
            />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;
