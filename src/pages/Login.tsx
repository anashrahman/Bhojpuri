import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">▶</div>

          <span>
            Bhojpuri<span>Live</span>
          </span>
        </div>

        <h1>Welcome Back</h1>

        <p className="auth-subtitle">
          Login to continue watching and supporting creators.
        </p>

        <form className="auth-form">

          <label>
            Email or Phone
          </label>

          <input
            type="text"
            placeholder="Enter email or phone"
          />

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
          />

          <div className="auth-options">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="primary-button auth-button"
          >
            Login
          </button>

        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-switch">
          Don't have an account?{" "}
          <Link to="/register">
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;