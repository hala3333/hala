import './AdminDashboard.css'

function AdminDashboard({ onBackToWelcome, onGoToAddMeal, onGoToDeleteMeal, onGoToViewAllMeals }) {
  const handleAddNewMeal = () => {
    // Navigate to Add New Meal page
    onGoToAddMeal();
  };

  const handleDeleteMeal = () => {
    // Navigate to Delete Meal page
    onGoToDeleteMeal();
  };

  const handleViewAllMeals = () => {
    // Navigate to View All Meals page
    onGoToViewAllMeals();
  };

  return (
    <div className="admin-dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
        <nav className="navigation">
          <button className="back-btn" onClick={onBackToWelcome}>
            ← Back to Home
          </button>
          <span className="admin-badge">Admin Panel</span>
        </nav>
      </header>

      {/* Main Dashboard Content */}
      <main className="dashboard-main">
        <div className="dashboard-content">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">Manage your restaurant's menu and operations</p>
          
          <div className="admin-actions">
            <div className="action-card">
              <div className="action-icon">➕</div>
              <h3 className="action-title">Add New Meal</h3>
              <p className="action-description">Add new dishes to your restaurant menu</p>
              <button className="action-btn add-btn" onClick={handleAddNewMeal}>
                Add New Meal
              </button>
            </div>

            <div className="action-card">
              <div className="action-icon">🗑️</div>
              <h3 className="action-title">Delete Meal</h3>
              <p className="action-description">Remove dishes from your restaurant menu</p>
              <button className="action-btn delete-btn" onClick={handleDeleteMeal}>
                Delete Meal
              </button>
            </div>

            <div className="action-card">
              <div className="action-icon">📋</div>
              <h3 className="action-title">View All Meals</h3>
              <p className="action-description">Browse and manage all menu items</p>
              <button className="action-btn view-btn" onClick={handleViewAllMeals}>
                View All Meals
              </button>
            </div>
          </div>

          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-number">6</div>
              <div className="stat-label">Total Meals</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">Categories</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15</div>
              <div className="stat-label">Orders Today</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>Admin Panel - Foode's Restaurant Management System</p>
        <p>For technical support: 07985154911641</p>
      </footer>
    </div>
  );
}

export default AdminDashboard;
