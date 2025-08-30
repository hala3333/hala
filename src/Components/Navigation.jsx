import React from 'react';
import './Navigation.css';

function Navigation({ 
  currentPage, 
  onGoBack, 
  onGoHome, 
  onGoToCart, 
  onGoToMenu, 
  onGoToAdminDashboard,
  cartItemCount = 0,
  showBackButton = true,
  showHomeButton = false,
  showCartButton = false,
  showMenuButton = false,
  showDashboardButton = false,
  customTitle = ""
}) {
  const getPageTitle = () => {
    if (customTitle) return customTitle;
    
    switch (currentPage) {
      case 'welcome': return 'Foode\'s Restaurant';
      case 'userLogin': return 'User Login';
      case 'userSignup': return 'Sign Up';
      case 'adminLogin': return 'Admin Login';
      case 'menu': return 'Our Menu';
      case 'cart': return 'Shopping Cart';
      case 'adminDashboard': return 'Admin Dashboard';
      case 'addMeal': return 'Add New Meal';
      case 'deleteMeal': return 'Delete Meal';
      case 'viewAllMeals': return 'All Meals';
      default: return 'Foode\'s Restaurant';
    }
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-left">
          {showBackButton && onGoBack && (
            <button className="nav-btn back-btn" onClick={onGoBack}>
              ← Back
            </button>
          )}
          {showHomeButton && onGoHome && (
            <button className="nav-btn home-btn" onClick={onGoHome}>
              🏠 Home
            </button>
          )}
        </div>

        <div className="nav-center">
          <h1 className="nav-title">{getPageTitle()}</h1>
        </div>

        <div className="nav-right">
          {showMenuButton && onGoToMenu && (
            <button className="nav-btn menu-btn" onClick={onGoToMenu}>
              📋 Menu
            </button>
          )}
          {showCartButton && onGoToCart && (
            <button className="nav-btn cart-btn" onClick={onGoToCart}>
              🛒 Cart {cartItemCount > 0 && <span className="cart-count">({cartItemCount})</span>}
            </button>
          )}
          {showDashboardButton && onGoToAdminDashboard && (
            <button className="nav-btn dashboard-btn" onClick={onGoToAdminDashboard}>
              📊 Dashboard
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
