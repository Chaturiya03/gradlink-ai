import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './ResumeAnalyzer.css'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const skills = [
  { name: 'Data Structures', score: 82 },
  { name: 'React', score: 76 },
  { name: 'Node.js', score: 68 },
  { name: 'SQL', score: 74 },
  { name: 'Communication', score: 88 },
]

const strengths = [
  'Clear project impact with measurable outcomes.',
  'Good balance of technical skills and leadership signals.',
  'Relevant coursework aligns with software development roles.',
]

const weaknesses = [
  'Some bullet points use responsibilities instead of achievements.',
  'Missing role-specific keywords for backend and cloud positions.',
  'Project links need stronger visibility near the top section.',
]

const improvements = [
  'Rewrite project bullets with action, metric, and result.',
  'Add keywords from target job descriptions before applying.',
  'Group technical skills by language, framework, database, and tools.',
  'Keep the resume to one page with tighter spacing and consistent dates.',
]

function ResumeAnalyzer() {
  const [resumeFile, setResumeFile] = useState(null)

  const atsScore = useMemo(() => (resumeFile ? 86 : 72), [resumeFile])

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0]

    if (file) {
      setResumeFile(file)
    }
  }

  return (
    <section className="dashboard-page resume-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link className={item.label === 'Resume Analyzer' ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Resume readiness</span>
          <strong>{atsScore}% ATS match estimated</strong>
          <p>4 improvements suggested</p>
        </div>
      </aside>

      <div className="dashboard-main resume-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Resume analyzer</p>
            <h1>Upload your resume and sharpen it for placements.</h1>
          </div>
          <Link className="nav-cta" to="/dashboard">Dashboard</Link>
        </header>

        <section className="resume-hero-grid">
          <article className="resume-upload-card">
            <div>
              <p className="eyebrow">Upload resume PDF</p>
              <h2>Analyze your latest resume</h2>
              <p>
                Add a PDF resume to preview structure, estimate ATS strength, and review skills,
                strengths, weaknesses, and suggested improvements.
              </p>
            </div>

            <label className="resume-upload-action">
              Choose PDF
              <input type="file" accept=".pdf,application/pdf" onChange={handleResumeUpload} />
            </label>

            <div className="uploaded-file">
              <span>Selected file</span>
              <strong>{resumeFile ? resumeFile.name : 'No resume uploaded yet'}</strong>
            </div>
          </article>

          <article className="ats-score-card" aria-label="ATS score card">
            <div className="score-ring" style={{ '--score': `${atsScore * 3.6}deg` }}>
              <div>
                <strong>{atsScore}%</strong>
                <span>ATS Score</span>
              </div>
            </div>
            <p>Strong profile match for entry-level software roles with room to improve keywords.</p>
          </article>
        </section>

        <section className="resume-analysis-grid">
          <article className="resume-preview-card" aria-label="Resume preview">
            <div className="resume-card-heading">
              <p className="eyebrow">Resume preview</p>
              <h2>One-page structure</h2>
            </div>

            <div className="resume-preview-sheet">
              <div className="preview-header">
                <span></span>
                <div>
                  <strong>{resumeFile ? resumeFile.name.replace('.pdf', '') : 'Ananya Sharma'}</strong>
                  <p>Software Developer · React · Java · SQL</p>
                </div>
              </div>
              <div className="preview-line wide"></div>
              <div className="preview-line"></div>
              <div className="preview-section">
                <strong>Projects</strong>
                <div className="preview-line wide"></div>
                <div className="preview-line short"></div>
              </div>
              <div className="preview-section">
                <strong>Skills</strong>
                <div className="preview-pill-row">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>SQL</span>
                </div>
              </div>
            </div>
          </article>

          <article className="skills-card" aria-label="Skills analysis">
            <div className="resume-card-heading">
              <p className="eyebrow">Skills analysis</p>
              <h2>Keyword coverage</h2>
            </div>

            <div className="skills-chart">
              {skills.map((skill) => (
                <div className="skill-bar" key={skill.name}>
                  <div className="skill-bar-top">
                    <span>{skill.name}</span>
                    <strong>{skill.score}%</strong>
                  </div>
                  <div className="skill-track">
                    <div style={{ width: `${skill.score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="feedback-grid" aria-label="Resume feedback">
          <article className="feedback-card">
            <p className="eyebrow">Strengths</p>
            <h2>What is working</h2>
            <ul>
              {strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="feedback-card">
            <p className="eyebrow">Weaknesses</p>
            <h2>What needs attention</h2>
            <ul>
              {weaknesses.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="feedback-card improvement-card">
            <p className="eyebrow">Suggested improvements</p>
            <h2>Next edits to make</h2>
            <ul>
              {improvements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      </div>
    </section>
  )
}

export default ResumeAnalyzer
