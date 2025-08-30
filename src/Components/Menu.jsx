import './Menu.css'
import Navigation from './Navigation'

function Menu({ onBackToWelcome, onAddToCart, onGoToCart, cartItemCount = 0 }) {
  const dishes = [
    {
      id: 1,
      name: "Mansaf",
      price: "20 JD",
      image: "/placeholder-dish.jpg",
      description: "Traditional Jordanian dish with lamb and yogurt sauce"
    },
    {
      id: 2,
      name: "Kabsa",
      price: "18 JD",
      image: "/placeholder-dish.jpg",
      description: "Aromatic rice dish with spiced meat and vegetables"
    },
    {
      id: 3,
      name: "Shawarma",
      price: "8 JD",
      image: "/placeholder-dish.jpg",
      description: "Grilled meat wrapped in pita bread with vegetables"
    },
    {
      id: 4,
      name: "Falafel",
      price: "6 JD",
      image: "/placeholder-dish.jpg",
      description: "Deep-fried chickpea balls served with tahini sauce"
    },
    {
      id: 5,
      name: "Hummus",
      price: "5 JD",
      image: "/placeholder-dish.jpg",
      description: "Creamy chickpea dip served with fresh vegetables"
    },
    {
      id: 6,
      name: "Knafeh",
      price: "12 JD",
      image: "/placeholder-dish.jpg",
      description: "Sweet cheese pastry soaked in sugar syrup"
    }
  ];

  const handleAddToCart = (dish) => {
    // Add to cart functionality
    onAddToCart(dish);
    alert(`Added ${dish.name} to cart for ${dish.price}`);
  };

  return (
    <div className="menu-container">
      <Navigation 
        currentPage="menu"
        onGoBack={onBackToWelcome}
        onGoToCart={onGoToCart}
        cartItemCount={cartItemCount}
        showBackButton={true}
        showCartButton={true}
      />
      
      {/* Header */}
      <header className="menu-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
      </header>

      {/* Main Menu Content */}
      <main className="menu-main">
        <div className="menu-content">
          <h1 className="menu-title">Our Menu</h1>
          <p className="menu-subtitle">Discover our delicious selection of traditional and modern dishes</p>
          
          <div className="dishes-grid">
            {dishes.map((dish) => (
              <div key={dish.id} className="dish-card">
                <div className="card-image">
                  <div className="image-placeholder">
                    {/* Placeholder for dish image */}
                    <span className="placeholder-text">Image</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3 className="dish-name">{dish.name}</h3>
                  <p className="dish-description">{dish.description}</p>
                  <div className="card-footer">
                    <span className="dish-price">{dish.price}</span>
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(dish)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="menu-footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  );
}

export default Menu;
