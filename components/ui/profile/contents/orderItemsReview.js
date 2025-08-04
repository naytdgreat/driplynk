import {
  setActiveProduct,
  setActiveReviewPage,
} from "@/redux/actions/uiActions";
import {
  selectActiveReviewPage,
  selectActiveOrder,
} from "@/redux/selectors/uiSelectors";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Backdrop from "../../common/backdrop";
import api from "@/api/api";

const OrderItemsReview = ({ orderId }) => {
  const dispatch = useDispatch();

  const handleBack = () => {
    // Logic to handle going back to the order history page
    dispatch(setActiveReviewPage("reviewHistory"));
  };

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrderInfo = async (more = false) => {
    try {
      setLoading(true);
      const response = await api.get(`/user/order/${orderId}`);
      const retrievedData = response?.data?.data?.items || {};
      setCartItems(retrievedData);
    } catch (error) {
      console.error("Failed to fetch protected data:", error);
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

  const activeOrder = useSelector(selectActiveOrder);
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
                  <div key={product.variant_id + product.size}>
                    <div className="thumbnail">
                      <img
                        src={product.images.main_image}
                        alt={product.product_name}
                      />
                    </div>
                    <div className="details">
                      <div className="top">
                        <h4>{product.product_name}</h4>
                        <span>({product.quantity})</span>
                      </div>
                      <span>SIZE {product.size}</span>
                      {/* <div className="ratings">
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
                      </div> */}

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
