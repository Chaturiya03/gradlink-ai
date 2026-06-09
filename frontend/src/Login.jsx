import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year']

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please try again.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (loginError) {
      setError(loginError.message)
    }
  }

  return (
    <section className="auth-page">
      <Link className="brand auth-brand" to="/" aria-label="GradLink AI home">
        <span className="brand-mark">G</span>
        <span>GradLink AI</span>
      </Link>

      <div className="auth-shell">
        <div className="auth-copy">
          <p className="eyebrow">Welcome back</p>
          <h1>Continue your placement prep with GradLink AI.</h1>
          <p>
            Access saved notes, coding roadmaps, resume feedback, and campus insights from
            one focused student workspace.
          </p>
        </div>

        <form className="auth-card" onSubmit={handleLogin}>
          <div>
            <p className="eyebrow">Student login</p>
            <h2>Login</h2>
          </div>

          <label>
            <span>Name</span>
            <input type="text" name="name" placeholder="Enter your name" autoComplete="name" />
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@college.edu"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <div className="form-grid">
            <label>
              <span>Branch</span>
              <input type="text" name="branch" placeholder="CSE" autoComplete="organization-title" />
            </label>

            <label>
              <span>Year</span>
              <select name="year" defaultValue="">
                <option value="" disabled>Select year</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </label>
          </div>

          {error && <p className="auth-switch" role="alert">{error}</p>}

          <button
            type="submit"
            className="primary-btn auth-submit"
          >
            Login
          </button>

          <p className="auth-switch">
            New to GradLink AI? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Login
