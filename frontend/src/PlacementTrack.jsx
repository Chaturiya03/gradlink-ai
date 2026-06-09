import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  companies,
  getCompanySlug,
  interviewExperiences,
  navItems,
  roadmaps,
} from './placementData.js'
import './PlacementHub.css'

function PlacementTrack() {
  const navigate = useNavigate()
  const { companyName } = useParams()
  const company = companies.find((currentCompany) => getCompanySlug(currentCompany.name) === companyName)
  const relatedExperiences = company
    ? interviewExperiences.filter((experience) => experience.company === company.name)
    : []
  const recommendedRoadmaps = roadmaps.filter((roadmap) => {
    if (!company) {
      return false
    }

    const searchableText = [roadmap.title, ...roadmap.steps].join(' ').toLowerCase()
    return company.stack.some((skill) => searchableText.includes(skill.toLowerCase()))
      || company.role.toLowerCase().includes('developer')
      || company.role.toLowerCase().includes('engineer')
  })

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
          <span>Placement track</span>
          <strong>{company ? company.name : 'Company not found'}</strong>
          <p>Roadmap, skills, and interview notes</p>
        </div>
      </aside>

      <div className="dashboard-main placement-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Placement track</p>
            <h1>{company ? company.name : 'Company track not found'}</h1>
          </div>
          <button className="nav-cta" type="button" onClick={() => navigate('/placement-hub')}>
            Back to Placement Hub
          </button>
        </header>

        {!company ? (
          <section className="placement-track-empty">
            <h2>No matching company track</h2>
            <p>The requested placement track is not available yet.</p>
            <button type="button" onClick={() => navigate('/placement-hub')}>
              Back to Placement Hub
            </button>
          </section>
        ) : (
          <>
            <section className="placement-track-hero">
              <div>
                <p className="eyebrow">{company.status}</p>
                <h2>{company.role}</h2>
                <p>{company.description}</p>
              </div>
              <div className="placement-track-package">
                <span>Package</span>
                <strong>{company.package}</strong>
              </div>
            </section>

            <section className="placement-track-grid">
              <article className="placement-track-panel">
                <div className="placement-section-heading">
                  <p className="eyebrow">Required skills</p>
                  <h2>Focus areas</h2>
                </div>
                <div className="company-stack">
                  {company.stack.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>

              <article className="placement-track-panel">
                <div className="placement-section-heading">
                  <p className="eyebrow">Company status</p>
                  <h2>{company.status}</h2>
                </div>
                <p>{company.name} is targeting the {company.role} role with a {company.package} package.</p>
              </article>
            </section>

            <section className="placement-track-panel">
              <div className="placement-section-heading">
                <p className="eyebrow">Interview preparation roadmap</p>
                <h2>Recommended sequence</h2>
              </div>
              <ol className="placement-track-roadmap">
                {company.roadmap.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            <section className="placement-content-grid">
              <div className="experience-panel" aria-label={`${company.name} interview experiences`}>
                <div className="placement-section-heading">
                  <p className="eyebrow">Interview experiences</p>
                  <h2>Senior notes for {company.name}</h2>
                </div>

                <div className="experience-list">
                  {relatedExperiences.length > 0 ? (
                    relatedExperiences.map((experience) => (
                      <article className="experience-card" key={`${experience.company}-${experience.author}`}>
                        <div>
                          <h3>{experience.company}</h3>
                          <span>{experience.author} - {experience.rounds}</span>
                        </div>
                        <p>{experience.takeaway}</p>
                      </article>
                    ))
                  ) : (
                    <article className="experience-card">
                      <div>
                        <h3>{company.name}</h3>
                        <span>Track note</span>
                      </div>
                      <p>
                        No senior interview story has been added yet. Start with the roadmap above and
                        collect role-specific questions after the next campus drive.
                      </p>
                    </article>
                  )}
                </div>
              </div>

              <div className="internship-panel" aria-label="Related roadmaps">
                <div className="placement-section-heading">
                  <p className="eyebrow">Related roadmaps</p>
                  <h2>Practice paths</h2>
                </div>
                <div className="roadmap-steps">
                  {(recommendedRoadmaps.length > 0 ? recommendedRoadmaps : roadmaps).map((roadmap) => (
                    <span key={roadmap.title}>{roadmap.title}</span>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </section>
  )
}

export default PlacementTrack
