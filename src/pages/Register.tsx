import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">▶</div>

          <span>
            Bhojpuri<span>Live</span>
          </span>
        </div>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join BhojpuriLive and discover live entertainment.
        </p>

        <form className="auth-form">

          <label>
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your name"
          />

          <label>
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
          />

          <label>
            Phone Number
          </label>

          <input
            type="tel"
            placeholder="Enter phone number"
          />

          <label>
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
          />

          <button
            type="submit"
            className="primary-button auth-button"
          >
            Create Account
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;