function CartSidebar({
    cart,
    increaseQuantity,
    decreaseQuantity,
    handleCheckout,
  }) {
    const totalItems = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  
    const totalPrice = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  
    return (
      <div className="cart-sidebar">
        <h2>🛒 Cart</h2>
  
        {cart.length === 0 ? (
        <div className="empty-cart">
         <h3>🛒</h3>
         <p>Your cart is empty.</p>
         <p>Add some delicious food!</p>
       </div>
        ) : (
          <>
    <ul>
     {cart.map((item) => (
      <li key={item.id} className="cart-item">
       <div>
        <strong>{item.name}</strong>
        <p>₹{item.price * item.quantity}</p>
       </div>

       <div className="quantity-controls">
        <button onClick={() => decreaseQuantity(item.id)}>
          −
        </button>

        <span>{item.quantity}</span>

        <button onClick={() => increaseQuantity(item.id)}>
          +
        </button>
      </div>
    </li>
  ))}
</ul>
  
    <hr />

    <h3>Total Items: {totalItems}</h3>

    <h3>Total Price: ₹{totalPrice}</h3>

    <button
  className="checkout-btn"
  onClick={handleCheckout}
>
  Checkout
</button>
</>
        )}
      </div>
    );
  }
  
  export default CartSidebar;