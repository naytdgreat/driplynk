"use client";
import "../../../src/styles/styles.css";
import Navigation from "../../../components/ui/common/navigation/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Backdrop from "../../../components/ui/common/backdrop";

const Carts = () => {
  const router = useRouter();
  const retrievedCarts = [
    {
      id: 1,
      cartName: "Cart 1",
      totalPrice: 450.0,
      dateCreated: "27/05/25",
    },
    {
      id: 2,
      cartName: "My Jordan Pairs",
      totalPrice: 740.57,
      dateCreated: "27/05/25",
    },
    {
      id: 3,
      cartName: "Nike Products",
      totalPrice: 12000.0,
      dateCreated: "27/05/25",
    },
  ];
  const [myCart, setMyCart] = useState(retrievedCarts);
  const [selectedId, setSelectedId] = useState(null);
  const [showAlert, setShowAlert] = useState(false);

  const toggleRemovalDisplay = (id) => {
    setShowAlert(!showAlert);
    setSelectedId(id); //set or reset selected Id
  };

  const deleteCart = () => {
    const newCart = myCart.filter((prev) => prev.id !== selectedId);
    setMyCart(newCart);
    setShowAlert(false);
  };

  return (
    <div>
      <Navigation />
      <div className="bread-crumbs">
        <div>
          <div>
            <span>Carts</span>
          </div>
        </div>
      </div>
      <div className="cart-list">
        {myCart &&
          myCart.map((cart) => {
            return (
              <div key={cart.id}>
                <div className="top">
                  <div>
                    <h4>{cart.cartName}</h4> <h4>${cart.totalPrice}</h4>
                  </div>
                  <div>
                    <span>Date</span> <span>{cart.dateCreated}</span>
                  </div>
                </div>
                <div className="btn-group">
                  <button onClick={() => toggleRemovalDisplay(cart.id)}>
                    Clear cart
                  </button>
                  <button onClick={() => router.push(`/carts/${cart.id}`)}>
                    View cart
                  </button>
                </div>
              </div>
            );
          })}
      </div>
      <div className={`cart-remove ${showAlert ? "show" : ""}`}>
        <Backdrop />
        <div className="action-container">
          <div className="action-modal">
            <div className="body">
              <div>
                <img src="/images/icons/error-warning.svg" />
              </div>
              <h4>Clear Cart</h4>
              <span>Are you sure you to permanently delete this cart</span>
            </div>
            <div className="btn-group">
              <button onClick={() => toggleRemovalDisplay(null)}>Cancel</button>
              <button onClick={deleteCart}>Continue</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carts;
