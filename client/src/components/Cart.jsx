function Cart({ cart, summary, updateItem, removeItem, clearCart }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <h4>{item.title}</h4>
          <p>${(item.price * item.quantity).toFixed(2)}</p>
          <button disabled={item.quantity <= 1} onClick={() => updateItem(item.id, item.quantity - 1)}>-</button>
          <span> {item.quantity} </span>
          <button disabled={item.quantity >= item.stock} onClick={() => updateItem(item.id, item.quantity + 1)}>+</button>{" "}
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      {cart.length > 0 && summary && (
        <div>
          <p>Total items: {summary.totalQuantity}</p>
          <p>Subtotal: ${summary.subtotal.toFixed(2)}</p>
          <p>Discount: ${summary.discount.toFixed(2)}</p>
          <h3>Total: ${summary.total.toFixed(2)}</h3>
          <button onClick={clearCart}>Clear Cart</button>
        </div>
      )}
    </div>
  );
}

export default Cart;