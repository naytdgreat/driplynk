import {
  setActiveProduct,
  setActiveReviewPage,
} from "@/redux/actions/uiActions";
import {
  selectActiveReviewPage,
  selectActiveOrder,
} from "@/redux/selectors/uiSelectors";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Backdrop from "../../common/backdrop";

const OrderItemsReview = () => {
  const dispatch = useDispatch();

  const handleBack = () => {
    // Logic to handle going back to the order history page
    dispatch(setActiveReviewPage("reviewHistory"));
  };

  const orderRetrieved = {
    cartName: "Cart 1",
    cartItems: [
      {
        productId: 1,
        productName: "Nike Tech Hoodie",
        copiesSold: "3.3K",
        ratings: {
          averageRating: 4.5,
          ratingCount: "3.6K",
          myRating: 0,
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
          myRating: 4,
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
          myRating: 3,
        },
        price: 1350.0,
        oldPrice: 1470.99,
        qty: 9,
        size: "SM",
        thumbnail: "/images/illustrations/pink-hoodie.png",
      },
    ],
  };

  const activeOrder = useSelector(selectActiveOrder);
  const [cartItems, setCartItems] = useState(orderRetrieved.cartItems);
  const [showModal, setShowModal] = useState(false);
  const [productId, setProductId] = useState(null);
  const [ratingValue, setRatingValue] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const toggleModal = (productId) => {
    setShowModal(!showModal);
    setProductId(productId);
    if (productId) {
      const product = cartItems.find((item) => item.productId === productId);
      if (product) {
        setRatingValue(product.ratings.myRating);
      }
    }

    console.log("Toggling modal for product ID:", productId);
  };

  const handleReviewSubmit = () => {
    console.log("Submitting review for product ID:", productId);
    console.log("Rating:", ratingValue);
    console.log("Review text:", reviewText);
    //update the product's ratings in cartItems
    const updatedCartItems = cartItems.map((item) => {
      if (item.productId === productId) {
        return {
          ...item,
          ratings: {
            ...item.ratings,
            myRating: ratingValue,
          },
        };
      }
      return item;
    });
    setCartItems(updatedCartItems);

    //send via endpoint or API call
    // Reset the form
    setShowModal(false);
    setProductId(null);
    setRatingValue(0);
    setReviewText("");
  };

  const openProductReviews = (productId) => {
    console.log("Opening reviews for product ID:", productId);
    dispatch(setActiveReviewPage("productReviews"));
    dispatch(setActiveProduct(productId));
  };

  return (
    <>
      <h4 className="tab-header">
        <img
          onClick={() => handleBack()}
          src="/images/icons/arrow-left-two.svg"
        />
        {activeOrder}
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
            ? cartItems.map((product) => {
                const myRating = product.ratings.myRating;
                return (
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
                          <img
                            className="point"
                            src="/images/icons/offline.svg"
                            alt="divider"
                          />
                          <span
                            onClick={() =>
                              openProductReviews(product.productId)
                            }
                            className="link"
                          >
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
                    </div>
                    <div className="review-section">
                      <div className="stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <img
                            key={star}
                            src={
                              myRating >= star
                                ? "/images/icons/full-star.svg"
                                : "/images/icons/empty-star.svg"
                            }
                            alt="star"
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => toggleModal(product.productId)}
                        className={myRating > 0 ? "rated" : ""}
                      >
                        Rate
                      </button>
                    </div>
                  </div>
                );
              })
            : "Cart is empty"}
        </div>
      </div>
      <div className={`modaly ${showModal ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div style={{ textAlign: "left" }} className="body">
              <div>
                <img className="orange" src="/images/icons/full-star.svg" />
              </div>
              <h4>Rate Drip</h4>
              <div className="rate-stars">
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>
                      <img
                        onClick={() => setRatingValue(star)}
                        src={
                          ratingValue >= star
                            ? "/images/icons/full-star.svg"
                            : "/images/icons/empty-star.svg"
                        }
                        alt="star"
                      />
                    </span>
                  ))}
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Write your review (optional)"
                ></textarea>
              </div>
            </div>
            <div className="btn-group">
              <button onClick={() => toggleModal(null)}>Cancel</button>
              <button onClick={() => handleReviewSubmit()}>Done</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderItemsReview;
