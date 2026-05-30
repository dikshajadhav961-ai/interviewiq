import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Cart.css';
import Payment from "../Pages/Payment";

const Cart = ({ userId, onCheckoutSuccess }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCart();
  }, [userId]);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`http://localhost:8081/api/cart/items/${userId}`);
      setCartItems(res.data);

      const sum = res.data.reduce((acc, item) => acc + item.price, 0);
      setTotal(sum);
    } catch (err) {
      console.error("Error fetching cart", err);
    }
  };

  return (
    <div className="cart-card">
      <h2 className="cart-title">My Shopping Cart</h2>

      <div className="cart-items-list">
        {cartItems.length > 0 ? (
          cartItems.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <span className="item-name">{item.moduleName}</span>
                <span className="item-price">₹{item.price}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-msg">Your cart is empty.</p>
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total-row">
          <span>Total Amount:</span>
          <span className="total-amount">₹{total}</span>
        </div>

        {/* ✅ Payment only if cart not empty */}
        {cartItems.length > 0 && (
          <Payment
            userId={userId}
            amount={total}  // ✅ FIXED (no recalculation)
            modules={cartItems.map(item => item.moduleName)}
            onSuccess={() => {
              alert("Payment Done! Modules Unlocked");

              fetchCart(); // ✅ refresh cart after payment
              if (onCheckoutSuccess) {
  onCheckoutSuccess();
}
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Cart;