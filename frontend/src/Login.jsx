import { Link } from 'react-router-dom'

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year']

function Login() {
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

        <form className="auth-card">
          <div>
            <p className="eyebrow">Student login</p>
            <h2>Login</h2>
          </div>

          <label>
            <span>Name</span>
            <input type="text" name="name" placeholder="Enter your name" autoComplete="name" required />
          </label>

          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@college.edu" autoComplete="email" required />
          </label>

          <label>
            <span>Password</span>
            <input type="password" name="password" placeholder="Enter your password" autoComplete="current-password" required />
          </label>

          <div className="form-grid">
            <label>
              <span>Branch</span>
              <input type="text" name="branch" placeholder="CSE" autoComplete="organization-title" required />
            </label>

            <label>
              <span>Year</span>
              <select name="year" defaultValue="" required>
                <option value="" disabled>Select year</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </label>
          </div>

          <Link className="primary-btn auth-submit" to="/dashboard">Login</Link>

          <p className="auth-switch">
            New to GradLink AI? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Login
