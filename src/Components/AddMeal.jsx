import './AddMeal.css'

function AddMeal({ onBackToAdminDashboard, onBackToWelcome }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const mealName = formData.get('mealName');
    const country = formData.get('country');
    const price = formData.get('price');
    
    // Add meal functionality to be implemented
    alert(`New meal added!\nName: ${mealName}\nCountry: ${country}\nPrice: ${price} JD`);
    
    // Optionally navigate back to dashboard after successful addition
    // onBackToAdminDashboard();
  };

  const handleCancel = () => {
    // Navigate back to admin dashboard
    onBackToAdminDashboard();
  };

  return (
    <div className="add-meal-container">
      {/* Header */}
      <header className="add-meal-header">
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

      {/* Main Add Meal Content */}
      <main className="add-meal-main">
        <div className="add-meal-content">
          <h1 className="add-meal-title">Add New Meal</h1>
          <p className="add-meal-subtitle">Fill out the form below to add a new dish to your menu</p>
          
          <form className="add-meal-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="mealName" className="form-label">Meal Name</label>
              <input
                type="text"
                id="mealName"
                name="mealName"
                className="form-input"
                placeholder="Enter the dish name (e.g., Mansaf, Kabsa)"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="country" className="form-label">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                className="form-input"
                placeholder="Enter the country of origin (e.g., Jordan, Saudi Arabia)"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="price" className="form-label">Price (JD)</label>
              <input
                type="number"
                id="price"
                name="price"
                className="form-input"
                placeholder="Enter price in JD (e.g., 15)"
                min="0"
                step="0.1"
                required
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="save-btn">
                Save Meal
              </button>
              <button type="button" className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="add-meal-footer">
        <p>Admin Panel - Add New Meal</p>
        <p>For technical support: 07985154911641</p>
      </footer>
    </div>
  );
}

export default AddMeal;
