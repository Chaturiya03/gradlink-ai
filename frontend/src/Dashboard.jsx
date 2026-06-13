import { Link } from 'react-router-dom'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const dashboardCards = [
  {
    title: 'Knowledge Hub',
    path: '/knowledge-hub',
    metric: '240+',
    label: 'resources saved',
    description: 'Access notes, PDFs, PYQs, and subject collections from one searchable library.',
  },
  {
    title: 'Placement Hub',
    path: '/placement-hub',
    metric: '18',
    label: 'active company tracks',
    description: 'Follow interview updates, role prep, aptitude practice, and senior experiences.',
  },
  {
    title: 'Resume Analyzer',
    path: '/resume-analyzer',
    metric: '86%',
    label: 'profile readiness',
    description: 'Review keywords, skills, structure, and improvements before applications open.',
  },
  {
    title: 'Discussion Forum',
    path: '/discussion-forum',
    metric: '32',
    label: 'new campus posts',
    description: 'Ask questions, share answers, and learn from classmates and recent graduates.',
  },
  {
    title: 'Analytics',
    path: '/analytics',
    metric: '72%',
    label: 'roadmap progress',
    description: 'Track preparation momentum across resources, practice, resume, and placements.',
  },
]

function Dashboard() {
  return (
    <section className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item, index) => (
            <Link className={index === 0 ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Next goal</span>
          <strong>Complete DSA roadmap checkpoint</strong>
          <p>3 modules left this week</p>
        </div>
      </aside>

      <div className="dashboard-main" id="overview">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Student dashboard</p>
            <h1>
  Welcome back, {JSON.parse(localStorage.getItem('user'))?.name || 'Student'}.
</h1>
          </div>
          <Link className="nav-cta" to="/login">Sign Out</Link>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Your academic command center is ready.</h2>
            <p>
              Continue where you left off: revise key resources, check placement updates,
              improve your resume, and join high-signal campus discussions.
            </p>
          </div>
          <div className="welcome-stats" aria-label="Dashboard summary">
            <div>
              <strong>12</strong>
              <span>Tasks due</span>
            </div>
            <div>
              <strong>7.8k</strong>
              <span>Prep points</span>
            </div>
          </div>
        </section>

        <section className="dashboard-grid" aria-label="GradLink AI dashboard features">
          {dashboardCards.map((card) => (
            <article className="dashboard-card" key={card.title}>
              <div className="dashboard-card-header">
                <div className="feature-icon">{card.title.charAt(0)}</div>
                <span>{card.label}</span>
              </div>
              <h3>{card.title}</h3>
              <strong>{card.metric}</strong>
              <p>{card.description}</p>
              {card.path && <Link className="dashboard-card-link" to={card.path}>Open module</Link>}
            </article>
          ))}
        </section>
      </div>
    </section>
  )
}

export default Dashboard
