import './AdminLogin.css'

function AdminLogin({ onBackToWelcome, onGoToAdminDashboard }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    
    // Admin login functionality - simplified authentication
    if (username && password) {
      // In a real app, you would validate credentials against a database
      onGoToAdminDashboard();
    } else {
      alert('Please enter both username and password');
    }
  };

  return (
    <div className="admin-login-container">
      {/* Header */}
      <header className="admin-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
        <nav className="navigation">
          <button className="back-btn" onClick={onBackToWelcome}>
            ← Back to Home
          </button>
        </nav>
      </header>

      {/* Main Admin Login Content */}
      <main className="admin-main">
        <div className="admin-form-wrapper">
          <h1 className="admin-title">Admin Login</h1>
          
          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="admin-username" className="form-label">Username</label>
              <input
                type="text"
                id="admin-username"
                name="username"
                className="form-input"
                placeholder="Enter admin username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="admin-password" className="form-label">Password</label>
              <input
                type="password"
                id="admin-password"
                name="password"
                className="form-input"
                placeholder="Enter admin password"
                required
              />
            </div>

            <button type="submit" className="admin-submit-btn">
              Login
            </button>
          </form>

          <div className="admin-options">
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="admin-footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  );
}

export default AdminLogin;
