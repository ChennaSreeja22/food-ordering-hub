function CheckoutModal({ show, onClose }) {
    if (!show) return null;
  
    return (
      <div className="modal-overlay">
        <div className="checkout-modal">
          <h2>🎉 Order Successful!</h2>
  
          <p>Your order has been placed successfully.</p>
  
          <p>Thank you for ordering with us!</p>
  
          <button onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }
  
  export default CheckoutModal;