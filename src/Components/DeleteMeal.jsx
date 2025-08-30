import './DeleteMeal.css'

function DeleteMeal({ onBackToAdminDashboard, onBackToWelcome }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const mealName = formData.get('mealName');
    
    if (mealName.trim()) {
      // Delete meal functionality to be implemented
      const confirmDelete = window.confirm(`Are you sure you want to delete "${mealName}" from the menu?`);
      if (confirmDelete) {
        alert(`"${mealName}" has been deleted from the menu.`);
        // Clear the search input after deletion
        e.target.reset();
      }
    } else {
      alert('Please enter a meal name to delete.');
    }
  };

  const handleCancel = () => {
    // Navigate back to admin dashboard
    onBackToAdminDashboard();
  };

  return (
    <div className="delete-meal-container">
      {/* Header */}
      <header className="delete-meal-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
        <nav className="navigation">
          <button className="back-btn" onClick={onBackToWelcome}>
            ← Back to Home
          </button>
          <button className="dashboard-btn" onClick={onBackToAdminDashboard}>
            Dashboard
          </button>
          <span className="admin-badge">Admin Panel</span>
        </nav>
      </header>

      {/* Main Delete Meal Content */}
      <main className="delete-meal-main">
        <div className="delete-meal-content">
          <h1 className="delete-meal-title">Delete Meal</h1>
          <p className="delete-meal-subtitle">Enter the name of the meal you want to remove from the menu</p>
          
          <form className="delete-meal-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="mealName" className="form-label">Meal Name</label>
              <input
                type="text"
                id="mealName"
                name="mealName"
                className="form-input search-input"
                placeholder="Type the meal name to delete (e.g., Mansaf, Kabsa)"
                required
              />
              <div className="search-hint">
                <span className="hint-icon">💡</span>
                <span className="hint-text">Tip: Make sure to enter the exact meal name as it appears in the menu</span>
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="delete-btn">
                Delete Meal
              </button>
              <button type="button" className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>

          {/* Sample meals for reference */}
          <div className="sample-meals">
            <h3 className="sample-title">Current Menu Items:</h3>
            <div className="sample-list">
              <span className="sample-item">Mansaf</span>
              <span className="sample-item">Kabsa</span>
              <span className="sample-item">Shawarma</span>
              <span className="sample-item">Falafel</span>
              <span className="sample-item">Hummus</span>
              <span className="sample-item">Knafeh</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="delete-meal-footer">
        <p>Admin Panel - Delete Meal</p>
        <p>For technical support: 07985154911641</p>
      </footer>
    </div>
  );
}

export default DeleteMeal;
