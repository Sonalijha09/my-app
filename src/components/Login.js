import React from "react";
import { Link } from "react-router-dom";


const Login = () => {
  return (
    <div className="login-container">
      <div className="login-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="icon"
          className="login-icon"
        />
        <h2 className="title">CampaignWaala</h2>
        <p className="subtitle">Login to CampaignWaala</p>
        <p className="info">
          Access your campaigns and manage your marketing efforts.
        </p>

        <form>
          <label>Email Address</label>
          <div className="input-box">
            <input type="email" placeholder="name@example.com" required />
          </div>

          <label>Password</label>
          <div className="input-box">
            <input type="password" placeholder="Enter your password" required />
          </div>

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          <Link to="/dashboard">
  <button type="button" className="login-btn">
    Login
  </button>
</Link>

          <p className="signup">
            Don’t have an account yet? <Link to="#">Create Account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;