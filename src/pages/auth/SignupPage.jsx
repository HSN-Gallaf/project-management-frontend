import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { signUp } from "../../services/authService"

function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    passwordConf: ""
})
const [submitting, setSubmitting] = useState(false)

const { firstName, lastName, username, password, passwordConf } = formData

function handleChange(event) {
  setError("")
  setFormData({ ...formData, [event.target.name]: event.target.value })
}

async function handleSubmit(event) {
  event.preventDefault()
  try {
    setSubmitting(true)
    await signUp(formData)
    navigate("/sign-in")
  } catch (err) {
    setError(err?.response?.data?.message || "Could not create the account.")
    setSubmitting(false)
  }
}

function isFormInvalid() {
  return !(firstName && lastName && username && password && password === passwordConf)
}

return (
<main>
<div>
<h1>Create your account</h1>
<p >Free to start</p>

<form  onSubmit={handleSubmit}>
<p >{error}</p>

<div>
  <div>
    <label htmlFor="firstName">First name</label>
    <input
      type="text"
      id="firstName" 
      value={firstName} 
      name="firstName" 
      onChange={handleChange} 
      required 
      />
    </div>

    <div>
      <label htmlFor="lastName">Last name</label>
      <input 
      type="text" 
      id="lastName" 
      value={lastName} 
      name="lastName" 
      onChange={handleChange} 
      required 
      />
    </div>
  </div>

    <div>
      <label htmlFor="username">Email</label>
      <input 
      type="email" 
      id="username" 
      value={username} 
      name="username" 
      onChange={handleChange} 
      required 
      />
    </div>

    <div>
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        value={password}
        name="password"
        onChange={handleChange}
        minLength={6}
        required
        />
    </div>

    <div>
      <label htmlFor="confirm">Confirm password</label>
      <input
        type="password"
        id="confirm"
        value={passwordConf}
        name="passwordConf"
        onChange={handleChange}
        required
        />
    </div>

    <button  disabled={isFormInvalid() || submitting}>
      {submitting ? "Creating account..." : "Create account"}
    </button>
</form>

<p>
  Already have an account? <Link to="/sign-in">Sign in</Link>
</p>
</div>
</main>
)
}

export default Signup
