import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Analytics from './Analytics.jsx'
import Dashboard from './Dashboard.jsx'
import DiscussionForum from './DiscussionForum.jsx'
import KnowledgeHub from './KnowledgeHub.jsx'
import Login from './Login.jsx'
import PlacementHub from './PlacementHub.jsx'
import PlacementTrack from './PlacementTrack.jsx'
import Register from './Register.jsx'
import ResumeAnalyzer from './ResumeAnalyzer.jsx'

const features = [
  {
    title: 'Knowledge Hub',
    description: 'Organize notes, PDFs, PYQs, and subject resources in one searchable academic workspace.',
  },
  {
    title: 'Placement Prep',
    description: 'Track company updates, interview experiences, aptitude practice, and role-specific preparation.',
  },
  {
    title: 'Resume Analyzer',
    description: 'Upload your resume and get AI-powered feedback on skills, keywords, structure, and readiness.',
  },
  {
    title: 'Coding Roadmaps',
    description: 'Follow guided paths for DSA, web development, projects, and interview-ready problem solving.',
  },
  {
    title: 'Peer Discussions',
    description: 'Ask questions, share answers, and learn from seniors, classmates, and recent graduates.',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Visualize progress across preparation, resource usage, resume scores, and placement goals.',
  },
]

function LandingPage() {
  return (
    <>
      <nav className="navbar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <div className="nav-links" aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#community">Community</a>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <Link className="nav-cta" to="/register">Get Started</Link>
      </nav>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">Cloud-based student intelligence platform</p>
          <h1>Study smarter, prepare better, and grow with your campus network.</h1>
          <p className="hero-text">
            GradLink AI brings notes, PYQs, placement preparation, interview experiences,
            resume analysis, coding roadmaps, and senior-junior knowledge sharing into one
            focused student platform.
          </p>

          <div className="hero-actions">
            <Link className="primary-btn" to="/register">Create Account</Link>
            <Link className="secondary-btn" to="/login">Login</Link>
          </div>
        </div>

        <div className="hero-panel" aria-label="Platform preview">
          <div className="panel-header">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="panel-body">
            <div className="metric-card">
              <p>Resume Score</p>
              <strong>86%</strong>
            </div>
            <div className="metric-card">
              <p>PYQs Saved</p>
              <strong>240+</strong>
            </div>
            <div className="roadmap-card">
              <span>DSA Roadmap</span>
              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>
            </div>
            <div className="activity-card">
              <p>Latest senior insight</p>
              <strong>"Revise DBMS joins before product interviews."</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <p className="eyebrow">Everything students need</p>
          <h2>A smarter academic and placement command center.</h2>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.title.charAt(0)}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="community-section" id="community">
        <div>
          <p className="eyebrow">Built for campus collaboration</p>
          <h2>Connect juniors, seniors, and placement-ready resources.</h2>
        </div>
        <p>
          Students can learn from real interview stories, share trusted materials, discover
          preparation paths, and turn scattered college knowledge into a living digital network.
        </p>
      </section>

      <footer className="footer" id="footer">
        <div>
          <a className="brand" href="#top" aria-label="GradLink AI home">
            <span className="brand-mark">G</span>
            <span>GradLink AI</span>
          </a>
          <p>Intelligent academic and career support for modern students.</p>
        </div>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#community">Community</a>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <main className="app">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/discussion-forum" element={<DiscussionForum />} />
        <Route path="/knowledge-hub" element={<KnowledgeHub />} />
        <Route path="/placement-hub" element={<PlacementHub />} />
        <Route path="/placement-hub/:companyName" element={<PlacementTrack />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </main>
  )
}

export default App
