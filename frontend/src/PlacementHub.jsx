import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { companies, getCompanySlug, interviewExperiences, navItems, roadmaps } from './placementData.js'
import './PlacementHub.css'

const internshipGuides = [
  'Build one deployable project with a clear problem statement.',
  'Keep a short proof-of-work portfolio ready before applying.',
  'Track referrals, application dates, and follow-ups every week.',
  'Prepare a 60-second pitch for your project and preferred role.',
]

function PlacementHub() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCompanies = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return companies.filter((company) =>
      [company.name, company.role, company.status, company.description, ...company.stack]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [searchTerm])

  return (
    <section className="dashboard-page placement-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link className={item.label === 'Placement Hub' ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Placement sprint</span>
          <strong>4 company tracks need attention</strong>
          <p>2 mock interviews due this week</p>
        </div>
      </aside>

      <div className="dashboard-main placement-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Placement hub</p>
            <h1>Track companies, interviews, roadmaps, and internships.</h1>
          </div>
          <Link className="nav-cta" to="/dashboard">Dashboard</Link>
        </header>

        <section className="placement-search" aria-label="Search companies">
          <label>
            <span>Search companies</span>
            <input
              type="search"
              placeholder="Search by company, role, skill, or status..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
          <div className="placement-summary">
            <strong>{filteredCompanies.length}</strong>
            <span>matching company tracks</span>
          </div>
        </section>

        <section className="company-grid" aria-label="Company cards">
          {filteredCompanies.map((company) => (
            <article className="company-card" key={company.name}>
              <div className="company-card-top">
                <span>{company.status}</span>
                <strong>{company.package}</strong>
              </div>
              <h2>{company.name}</h2>
              <p className="company-role">{company.role}</p>
              <p>{company.description}</p>
              <div className="company-stack">
                {company.stack.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => navigate(`/placement-hub/${getCompanySlug(company.name)}`)}
              >
                View Track
              </button>
            </article>
          ))}
        </section>

        <section className="placement-content-grid">
          <div className="experience-panel" aria-label="Interview experiences">
            <div className="placement-section-heading">
              <p className="eyebrow">Interview experiences</p>
              <h2>Senior notes from recent drives</h2>
            </div>

            <div className="experience-list">
              {interviewExperiences.map((experience) => (
                <article className="experience-card" key={`${experience.company}-${experience.author}`}>
                  <div>
                    <h3>{experience.company}</h3>
                    <span>{experience.author} · {experience.rounds}</span>
                  </div>
                  <p>{experience.takeaway}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="internship-panel" aria-label="Internship guidance">
            <div className="placement-section-heading">
              <p className="eyebrow">Internship guidance</p>
              <h2>Weekly action list</h2>
            </div>
            <ul>
              {internshipGuides.map((guide) => (
                <li key={guide}>{guide}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="roadmap-section" aria-label="Coding roadmaps">
          <div className="placement-section-heading">
            <p className="eyebrow">Coding roadmaps</p>
            <h2>Preparation paths by target role</h2>
          </div>

          <div className="roadmap-grid">
            {roadmaps.map((roadmap) => (
              <article className="placement-roadmap-card" key={roadmap.title}>
                <div className="roadmap-card-header">
                  <h3>{roadmap.title}</h3>
                  <strong>{roadmap.progress}</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: roadmap.progress }}></div>
                </div>
                <div className="roadmap-steps">
                  {roadmap.steps.map((step) => (
                    <span key={step}>{step}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default PlacementHub
