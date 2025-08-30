import { useState } from 'react'
import './App.css'
import UserLogin from './Components/UserLogin'
import AdminLogin from './Components/AdminLogin'
import UserSignup from './Components/UserSignup'
import Menu from './Components/Menu'
import Cart from './Components/Cart'
import AdminDashboard from './Components/AdminDashboard'
import AddMeal from './Components/AddMeal'
import DeleteMeal from './Components/DeleteMeal'
import ViewAllMeals from './Components/ViewAllMeals'

function App() {
  const [currentPage, setCurrentPage] = useState('welcome') // 'welcome', 'userLogin', 'adminLogin', 'userSignup', 'menu', 'cart', 'adminDashboard', 'addMeal', 'deleteMeal', or 'viewAllMeals'
  const [cartItems, setCartItems] = useState([]) // Cart state

  const handleUserLogin = () => {
    setCurrentPage('userLogin');
  };

  const handleAdminLogin = () => {
    setCurrentPage('adminLogin');
  };

  const handleBackToWelcome = () => {
    setCurrentPage('welcome');
  };

  const handleGoToSignup = () => {
    setCurrentPage('userSignup');
  };

  const handleBackToUserLogin = () => {
    setCurrentPage('userLogin');
  };

  const handleGoToMenu = () => {
    setCurrentPage('menu');
  };

  const handleGoToCart = () => {
    setCurrentPage('cart');
  };

  const handleGoToAdminDashboard = () => {
    setCurrentPage('adminDashboard');
  };

  const handleGoToAddMeal = () => {
    setCurrentPage('addMeal');
  };

  const handleGoToDeleteMeal = () => {
    setCurrentPage('deleteMeal');
  };

  const handleGoToViewAllMeals = () => {
    setCurrentPage('viewAllMeals');
  };

  const handleBackToAdminDashboard = () => {
    setCurrentPage('adminDashboard');
  };

  // Cart management functions
  const addToCart = (dish) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === dish.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...dish, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (itemId, newQuantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Render Delete Meal page
  if (currentPage === 'deleteMeal') {
    return <DeleteMeal onBackToAdminDashboard={handleBackToAdminDashboard} onBackToWelcome={handleBackToWelcome} />;
  }

  // Render View All Meals page
  if (currentPage === 'viewAllMeals') {
    return <ViewAllMeals onGoBack={handleBackToAdminDashboard} />;
  }

  // Render Add Meal page
  if (currentPage === 'addMeal') {
    return <AddMeal onBackToAdminDashboard={handleBackToAdminDashboard} onBackToWelcome={handleBackToWelcome} />;
  }

  // Render Admin Dashboard page
  if (currentPage === 'adminDashboard') {
    return <AdminDashboard onBackToWelcome={handleBackToWelcome} onGoToAddMeal={handleGoToAddMeal} onGoToDeleteMeal={handleGoToDeleteMeal} onGoToViewAllMeals={handleGoToViewAllMeals} />;
  }

  // Render Cart page
  if (currentPage === 'cart') {
    return <Cart 
      onBackToWelcome={handleBackToWelcome} 
      onGoToMenu={handleGoToMenu}
      cartItems={cartItems}
      onUpdateQuantity={updateQuantity}
      onRemoveItem={removeFromCart}
    />;
  }

  // Render Menu page
  if (currentPage === 'menu') {
    return <Menu 
      onBackToWelcome={handleBackToWelcome} 
      onAddToCart={addToCart}
      onGoToCart={handleGoToCart}
      cartItemCount={cartItems.length}
    />;
  }

  // Render User Signup page
  if (currentPage === 'userSignup') {
    return <UserSignup onBackToUserLogin={handleBackToUserLogin} onBackToWelcome={handleBackToWelcome} onGoToMenu={handleGoToMenu} />;
  }

  // Render Admin Login page
  if (currentPage === 'adminLogin') {
    return <AdminLogin onBackToWelcome={handleBackToWelcome} onGoToAdminDashboard={handleGoToAdminDashboard} />;
  }

  // Render User Login page
  if (currentPage === 'userLogin') {
    return <UserLogin onBackToWelcome={handleBackToWelcome} onGoToSignup={handleGoToSignup} onGoToMenu={handleGoToMenu} />;
  }

  // Render Welcome page (default)
  return (
    <div className="app-container">
      {/* Header Navigation */}
      <header className="header">
        <div className="logo-placeholder">
          {/* Logo placeholder */}
          <div className="logo-box"></div>
        </div>
        <nav className="navigation">
          <a href="#" className="nav-link">Home</a>
          <button className="nav-link menu-link" onClick={handleGoToMenu}>Menu</button>
          <button className="nav-link cart-link" onClick={handleGoToCart}>Cart ({cartItems.length})</button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-wrapper">
          <div className="left-section">
            <div className="image-placeholder">
              {/* Large image placeholder */}
            </div>
          </div>
          
          <div className="right-section">
            <h1 className="main-title">Welcome To Our Website</h1>
            <p className="description">
              Curabitur ullamcorper ultricies nisl. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum
            </p>
            
            <div className="login-buttons">
              <button className="login-btn admin-btn" onClick={handleAdminLogin}>
                Admin
              </button>
              <button className="login-btn user-btn" onClick={handleUserLogin}>
                User
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  )
}

export default App
