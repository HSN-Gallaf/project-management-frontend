import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { signIn } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import "./auth.css";

const SignInForm = () => {
const { setUser } = useAuth();
const navigate = useNavigate();
const [error, setError] = useState("");
const [submitting, setSubmitting] = useState(false);
const [formData, setFormData] = useState({
  username: "",
  password: "",
});

function handleChange(event) {
  setError("");
  setFormData({ ...formData, [event.target.name]: event.target.value });
}

async function handleSubmit(event) {
  event.preventDefault();
  try {
    setSubmitting(true);
    const signedInUser = await signIn(formData);

    setUser(signedInUser);
    navigate("/dashboard");

  } catch (err) {
    console.log(`Error: ${err}`);
    setError(err?.response?.data?.message || "Could not sign in. Try again.");
    setSubmitting(false);
  }
}

return (
<main className="container auth-wrapper">
<div className="auth-box">
<h1>Welcome back</h1>
<p className="auth-subtitle">Sign in to see your projects.</p>

<form className="form" autoComplete="off" onSubmit={handleSubmit}>
<p className="error">{error}</p>

<div className="field">
  <label htmlFor="username">Email</label>
  <input
    type="email"
    autoComplete="off"
    id="username"
    value={formData.username}
    name="username"
    onChange={handleChange}
    required
    />
</div>

<div className="field">
  <label htmlFor="password">Password</label>
  <input
    type="password"
    autoComplete="off"
    id="password"
    value={formData.password}
    name="password"
    onChange={handleChange}
    required
    />
</div>

<button className="btn btn-primary auth-submit" disabled={submitting}>
  {submitting ? "Signing in..." : "Sign in"}
</button>
</form>

<p className="auth-switch">
  New here? <Link to="/sign-up">Create an account</Link>
</p>
</div>
</main>
);
};

export default SignInForm;
