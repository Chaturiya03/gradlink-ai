import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year']

function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    graduationYear: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          department: formData.department,
          graduationYear: Number.parseInt(formData.graduationYear, 10),
          college: '',
          phone: '',
          skills: [],
          bio: ''
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed. Please try again.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      setSuccess('Registration successful.')
      navigate('/dashboard')
    } catch (registrationError) {
      setError(registrationError.message)
    } finally {
      setIsSubmitting(false)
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
          <p className="eyebrow">Start smarter</p>
          <h1>Create your student command center.</h1>
          <p>
            Build your academic profile, organize resources, and prepare for placements with
            AI-guided tools designed for campus life.
          </p>
        </div>

        <form className="auth-card" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">Student registration</p>
            <h2>Register</h2>
          </div>

          <label>
            <span>Name</span>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@college.edu"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-grid">
            <label>
              <span>Branch</span>
              <input
                type="text"
                name="department"
                placeholder="CSE"
                autoComplete="organization-title"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span>Year</span>
              <select
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select year</option>
                {years.map((year) => (
                  <option key={year} value={year.charAt(0)}>{year}</option>
                ))}
              </select>
            </label>
          </div>

          {error && <p className="auth-switch" role="alert">{error}</p>}
          {success && <p className="auth-switch" role="status">{success}</p>}

          <button className="primary-btn auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Register
