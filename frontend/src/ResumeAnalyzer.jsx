import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './ResumeAnalyzer.css'

const API_URL = 'http://localhost:5000/api/resumes'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const scoreItems = [
  { key: 'atsScore', name: 'ATS Score' },
  { key: 'skillsScore', name: 'Skills Score' },
  { key: 'projectsScore', name: 'Projects Score' },
  { key: 'internshipScore', name: 'Internship Score' },
]

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`,
})

const formatDate = (dateValue) => {
  if (!dateValue) {
    return 'Recently'
  }

  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateValue))
}

function ResumeAnalyzer() {
  const [resumeFile, setResumeFile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [history, setHistory] = useState([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isHistoryLoading, setIsHistoryLoading] = useState(true)
  const [error, setError] = useState('')

  const overallScore = analysis?.overallScore || 0

  const feedbackGroups = useMemo(
    () => [
      {
        label: 'Strengths',
        title: 'What is working',
        items: analysis?.strengths || [],
      },
      {
        label: 'Weaknesses',
        title: 'What needs attention',
        items: analysis?.weaknesses || [],
      },
      {
        label: 'Suggested improvements',
        title: 'Next edits to make',
        items: analysis?.suggestions || [],
        className: 'improvement-card',
      },
    ],
    [analysis],
  )

  const fetchHistory = useCallback(async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getAuthHeaders(),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load analysis history.')
      }

      setHistory(data)
      setError('')
    } catch (historyError) {
      setError(historyError.message)
      setHistory([])
    } finally {
      setIsHistoryLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(fetchHistory, 0)

    return () => window.clearTimeout(timeoutId)
  }, [fetchHistory])

  const handleResumeUpload = (event) => {
    const file = event.target.files?.[0]

    if (file) {
      setResumeFile(file)
      setError('')
    }
  }

  const analyzeResume = async () => {
    if (!resumeFile) {
      setError('Please choose a PDF resume before starting analysis.')
      return
    }

    const formData = new FormData()
    formData.append('resume', resumeFile)
    setIsAnalyzing(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Resume analysis failed. Please try again.')
      }

      setAnalysis(data)
      fetchHistory()
    } catch (analysisError) {
      setError(analysisError.message)
    } finally {
      setIsAnalyzing(false)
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
          <strong>{analysis ? `${overallScore}% overall score` : 'Upload a resume to analyze'}</strong>
          <p>{history.length} saved analyses</p>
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
                Add a PDF resume to get ai recruiter feedback on skills, projects,
                internships, education, certifications, achievements, and ATS compatibility.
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

            <button
              className="resume-analyze-button"
              type="button"
              onClick={analyzeResume}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
            </button>

            {error && <p className="auth-switch" role="alert">{error}</p>}
          </article>

          <article className="ats-score-card" aria-label="Overall score card">
            <div className="score-ring" style={{ '--score': `${overallScore * 3.6}deg` }}>
              <div>
                <strong>{overallScore}%</strong>
                <span>Overall Score</span>
              </div>
            </div>
            <p>
              {isAnalyzing
                ? 'ai is reading the resume and scoring each recruiter priority.'
                : 'Upload a PDF resume to generate an AI recruiter evaluation.'}
            </p>
          </article>
        </section>

        <section className="resume-analysis-grid">
          <article className="resume-preview-card" aria-label="Resume preview">
            <div className="resume-card-heading">
              <p className="eyebrow">Resume preview</p>
              <h2>{analysis?.filename || 'Awaiting analysis'}</h2>
            </div>

           <div className="resume-preview-sheet">

  <div className="preview-header">
    <span></span>

    <div>
      <strong>
        {analysis?.filename?.replace(/\.pdf$/i, '') || 'Upload a resume'}
      </strong>

      <p>
        {analysis
          ? `${analysis.overallScore}% Overall Resume Score`
          : 'Upload a resume to analyze'}
      </p>
    </div>
  </div>

  {analysis ? (
    <>
      <div className="preview-section">
        <strong>Strengths</strong>

        <ul>
          {analysis.strengths?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="preview-section">
        <strong>Weaknesses</strong>

        <ul>
          {analysis.weaknesses?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="preview-section">
        <strong>Suggestions</strong>

        <ul>
          {analysis.suggestions?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </>
  ) : (
    <p>No analysis available yet.</p>
  )}

</div>
                
          </article>

          <article className="skills-card" aria-label="Resume score analysis">
            <div className="resume-card-heading">
              <p className="eyebrow">Score analysis</p>
              <h2>Recruiter priorities</h2>
            </div>

            <div className="skills-chart">
              {scoreItems.map((item) => {
                const score = analysis?.[item.key] || 0

                return (
                  <div className="skill-bar" key={item.key}>
                    <div className="skill-bar-top">
                      <span>{item.name}</span>
                      <strong>{score}%</strong>
                    </div>
                    <div className="skill-track">
                      <div style={{ width: `${score}%` }}></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
        </section>

        <section className="feedback-grid" aria-label="Resume feedback">
          {feedbackGroups.map((group) => (
            <article className={`feedback-card ${group.className || ''}`} key={group.label}>
              <p className="eyebrow">{group.label}</p>
              <h2>{group.title}</h2>
              <ul>
                {group.items.length > 0 ? (
                  group.items.map((item) => <li key={item}>{item}</li>)
                ) : (
                  <li>Run an analysis to see personalized feedback.</li>
                )}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-history-card" aria-label="Analysis history">
          <div className="resume-card-heading">
            <p className="eyebrow">Analysis history</p>
            <h2>Previous resume analyses</h2>
          </div>

          <div className="resume-history-list">
            {isHistoryLoading ? (
              <p>Loading analysis history...</p>
            ) : history.length > 0 ? (
              history.map((item) => (
                <button type="button" key={item._id} onClick={() => setAnalysis(item)}>
                  <span>{item.filename}</span>
                  <strong>{item.overallScore}% overall</strong>
                  <small>{formatDate(item.createdAt)}</small>
                </button>
              ))
            ) : (
              <p>No resume analyses yet.</p>
            )}
          </div>
        </section>
      </div>
    </section>
  )
}

export default ResumeAnalyzer
