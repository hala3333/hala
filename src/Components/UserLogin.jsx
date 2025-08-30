import './UserLogin.css'
import Navigation from './Navigation'

function UserLogin({ onBackToWelcome, onGoToSignup, onGoToMenu }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    
    // Login functionality to be implemented
    alert(`Login attempted with username: ${username} and password: ${password ? '***' : 'empty'}`);
  };

  return (
    <div className="user-login-container">
      <Navigation 
        currentPage="userLogin"
        onGoBack={onBackToWelcome}
        onGoHome={onBackToWelcome}
        onGoToMenu={onGoToMenu}
        showBackButton={true}
        showHomeButton={true}
        showMenuButton={false}
      />
      
      {/* Header */}
      <header className="login-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
      </header>

      {/* Main Login Content */}
      <main className="login-main">
        <div className="login-form-wrapper">
          <h1 className="login-title">User Login</h1>
          
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                type="text"
                id="username"
                name="username"
                className="form-input"
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Login
            </button>
          </form>

          <div className="login-options">
            <a href="#" className="forgot-password">Forgot Password?</a>
            <p className="signup-link">
              Don't have an account? 
              <button className="link-btn" onClick={onGoToSignup}>
                Sign up
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="login-footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  );
}

export default UserLogin;
