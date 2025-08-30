import './UserSignup.css'
import Navigation from './Navigation'

function UserSignup({ onBackToUserLogin, onBackToWelcome, onGoToMenu }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // User signup functionality to be implemented
    alert(`Signup attempted with email: ${email} and password: ${password ? '***' : 'empty'}`);
  };

  return (
    <div className="user-signup-container">
      <Navigation 
        currentPage="userSignup"
        onGoBack={onBackToWelcome}
        onGoHome={onBackToWelcome}
        onGoToMenu={onGoToMenu}
        showBackButton={true}
        showHomeButton={true}
        showMenuButton={false}
      />
      
      {/* Header */}
      <header className="signup-header">
        <div className="logo-placeholder">
          <div className="logo-box"></div>
        </div>
      </header>

      {/* Main Signup Content */}
      <main className="signup-main">
        <div className="signup-form-wrapper">
          <h1 className="signup-title">User Signup</h1>
          
          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="signup-email" className="form-label">Username/Email</label>
              <input
                type="email"
                id="signup-email"
                name="email"
                className="form-input"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-password" className="form-label">Password</label>
              <input
                type="password"
                id="signup-password"
                name="password"
                className="form-input"
                placeholder="Create a password"
                required
                minLength="6"
              />
            </div>

            <button type="submit" className="signup-submit-btn">
              Sign Up
            </button>
          </form>

          <div className="signup-options">
            <p className="login-link">
              Already have an account? 
              <button className="link-btn" onClick={onBackToUserLogin}>
                Login here
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="signup-footer">
        <p>For more information please contact us</p>
        <p>07985154911641</p>
      </footer>
    </div>
  );
}

export default UserSignup;
