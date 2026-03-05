import { useSelector, useDispatch } from "react-redux";
import { increaseQty, decreaseQty } from "../redux/cartSlice";
import type { AppDispatch, RootState } from "../redux/store";

const Cart = () => {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch<AppDispatch>();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart">
      <h2>🛍 Your Damage</h2>

      {items.length === 0 && <p>Cart is empty gurlll</p>}

      {items.map((item) => (
        <div key={item.id} className="cartItem">
          <img src={item.image} className="cartImg" alt={item.name} />

          <div>
            <p>{item.name}</p>

            <div className="qty">
              <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>

              <span>{item.quantity}</span>

              <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            </div>
          </div>

          <p>₹{item.price * item.quantity}</p>
        </div>
      ))}

      <h3>Total ₹{total}</h3>
    </div>
  );
};

export default Cart;
