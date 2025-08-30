import './Cart.css'
import Navigation from './Navigation'

function Cart({ onBackToWelcome, onGoToMenu, cartItems, onUpdateQuantity, onRemoveItem }) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace(' JD', ''));
      return total + (price * item.quantity);
    }, 0).toFixed(2);
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  return (
    <div className="cart-container">
      <Navigation 
        currentPage="cart"
        onGoBack={onBackToWelcome}
        onGoHome={onBackToWelcome}
        onGoToMenu={onGoToMenu}
        showBackButton={true}
        showHomeButton={true}
        showMenuButton={true}
      />
      
      {/* Header */}
      <header className="cart-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
      </header>

      {/* Main Cart Content */}
      <main className="cart-main">
        <div className="cart-content">
          <h1 className="cart-title">Your Cart</h1>
          
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h2 className="empty-cart-title">Your cart is empty</h2>
              <p className="empty-cart-text">Browse our menu to add delicious items to your cart</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="item-image">
                      <div className="image-placeholder">
                        <span className="placeholder-text">Image</span>
                      </div>
                    </div>
                    <div className="item-details">
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-description">{item.description}</p>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <div className="item-controls">
                      <div className="quantity-controls">
                        <button 
                          className="quantity-btn decrease"
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity-display">{item.quantity}</span>
                        <button 
                          className="quantity-btn increase"
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="total-section">
                  <h3 className="total-label">Total: <span className="total-price">{calculateTotal()} JD</span></h3>
                  <button className="checkout-btn">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="cart-footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  );
}

export default Cart;
