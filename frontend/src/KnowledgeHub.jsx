import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './KnowledgeHub.css'

const API_BASE_URL = 'http://localhost:5000'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const uploadTypes = [
  {
    title: 'Upload Notes',
    type: 'note',
    description: 'Share lecture notes, revision sheets, and handwritten summaries.',
    accept: '.doc,.docx,.txt,.md,.jpg,.jpeg,.png',
  },
  {
    title: 'Upload PDFs',
    type: 'pdf',
    description: 'Add textbooks, lab manuals, assignments, and reference material.',
    accept: '.pdf',
  },
  {
    title: 'Upload PYQs',
    type: 'pyq',
    description: 'Save previous year questions with subject and semester context.',
    accept: '.pdf,.doc,.docx,.jpg,.jpeg,.png',
  },
]

const subjects = ['All Subjects', 'Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning']
const semesters = ['All Semesters', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7']

const typeLabels = {
  note: 'Notes',
  pdf: 'PDF',
  pyq: 'PYQ',
}

const getToken = () => localStorage.getItem('token')

const getFileTitle = (fileName) => fileName.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ')

const formatDate = (dateValue) => {
  if (!dateValue) return 'Recently'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateValue))
}

const formatResource = (resource) => ({
  id: resource._id,
  title: resource.title,
  type: typeLabels[resource.type] || resource.type,
  subject: resource.subject || 'General',
  semester: resource.semester ? `Semester ${resource.semester}` : 'All Semesters',
  updated: formatDate(resource.updatedAt || resource.createdAt),
  downloads: resource.downloads || 0,
  description: resource.description || 'Uploaded study resource.',
  fileUrl: resource.fileUrl,
})

const fetchKnowledgeResources = async (signal) => {
  const token = getToken()

  if (!token) {
    throw new Error('Please log in to view resources.')
  }

  const response = await fetch(`${API_BASE_URL}/api/knowledge`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    signal,
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to load resources.')
  }

  return data.map(formatResource)
}

function KnowledgeHub() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All Subjects')
  const [selectedSemester, setSelectedSemester] = useState('All Semesters')
  const [resources, setResources] = useState([])
  const [uploadMessage, setUploadMessage] = useState('')
  const [uploadError, setUploadError] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const loadResources = async () => {
      try {
        const fetchedResources = await fetchKnowledgeResources(controller.signal)
        setResources(fetchedResources)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setUploadError(error.message)
        }
      }
    }

    loadResources()

    return () => controller.abort()
  }, [])

  const handleUpload = async (event, upload) => {
    const file = event.target.files?.[0]
    if (!file) return

    const token = getToken()

    if (!token) {
      setUploadError('Please log in before uploading resources.')
      event.target.value = ''
      return
    }

    const formData = new FormData()
    formData.append('title', getFileTitle(file.name))
    formData.append('description', upload.description)
    formData.append('type', upload.type)
    formData.append('subject', selectedSubject === 'All Subjects' ? 'General' : selectedSubject)
    if (selectedSemester !== 'All Semesters') {
      formData.append('semester', selectedSemester.replace('Semester ', ''))
    }
    formData.append('file', file)

    setUploadMessage('')
    setUploadError('')
    setIsUploading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/api/knowledge`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed. Please try again.')
      }

      setUploadMessage('Resource uploaded successfully.')
      setResources((currentResources) => [formatResource(data), ...currentResources])
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setIsUploading(false)
      event.target.value = ''
    }
  }

  const handleOpenResource = (resource) => {
    if (!resource.fileUrl) {
      setUploadError('This resource does not have an uploaded file.')
      return
    }

    window.open(`${API_BASE_URL}${resource.fileUrl}`, '_blank', 'noopener,noreferrer')
  }

  const filteredResources = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return resources.filter((resource) => {
      const matchesSearch =
        !query ||
        [resource.title, resource.type, resource.subject, resource.semester, resource.description]
          .join(' ')
          .toLowerCase()
          .includes(query)
      const matchesSubject = selectedSubject === 'All Subjects' || resource.subject === selectedSubject
      const matchesSemester = selectedSemester === 'All Semesters' || resource.semester === selectedSemester

      return matchesSearch && matchesSubject && matchesSemester
    })
  }, [resources, searchTerm, selectedSubject, selectedSemester])

  return (
    <section className="dashboard-page knowledge-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link className={item.label === 'Knowledge Hub' ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Library health</span>
          <strong>58 resources reviewed this month</strong>
          <p>12 new uploads pending tags</p>
        </div>
      </aside>

      <div className="dashboard-main knowledge-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Knowledge hub</p>
            <h1>Find, upload, and organize study resources.</h1>
          </div>
          <Link className="nav-cta" to="/dashboard">Dashboard</Link>
        </header>

        <section className="knowledge-toolbar" aria-label="Knowledge Hub filters">
          <label className="knowledge-search">
            <span>Search resources</span>
            <input
              type="search"
              placeholder="Search notes, PDFs, PYQs, subjects..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label>
            <span>Subject</span>
            <select value={selectedSubject} onChange={(event) => setSelectedSubject(event.target.value)}>
              {subjects.map((subject) => (
                <option key={subject}>{subject}</option>
              ))}
            </select>
          </label>

          <label>
            <span>Semester</span>
            <select value={selectedSemester} onChange={(event) => setSelectedSemester(event.target.value)}>
              {semesters.map((semester) => (
                <option key={semester}>{semester}</option>
              ))}
            </select>
          </label>
        </section>

        <section className="upload-grid" aria-label="Upload resources">
          {uploadTypes.map((upload) => (
            <article className="upload-card" key={upload.title}>
              <div className="upload-icon">{upload.title.split(' ')[1].charAt(0)}</div>
              <div>
                <h2>{upload.title}</h2>
                <p>{upload.description}</p>
              </div>
              <label className="upload-action">
                {isUploading ? 'Uploading...' : 'Choose File'}
                <input
                  type="file"
                  accept={upload.accept}
                  disabled={isUploading}
                  onChange={(event) => handleUpload(event, upload)}
                />
              </label>
            </article>
          ))}
        </section>

        {(uploadMessage || uploadError) && (
          <p className={uploadError ? 'upload-status upload-status-error' : 'upload-status'} role={uploadError ? 'alert' : 'status'}>
            {uploadError || uploadMessage}
          </p>
        )}

        <section className="resource-section" aria-label="Resource cards">
          <div className="resource-heading">
            <div>
              <p className="eyebrow">Resource cards</p>
              <h2>{filteredResources.length} resources available</h2>
            </div>
            <span>Sorted by recent activity</span>
          </div>

          <div className="resource-grid">
            {filteredResources.map((resource) => (
              <article className="resource-card" key={resource.id}>
                <div className="resource-card-top">
                  <span className="resource-type">{resource.type}</span>
                  <span>{resource.updated}</span>
                </div>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <div className="resource-meta">
                  <span>{resource.subject}</span>
                  <span>{resource.semester}</span>
                </div>
                <div className="resource-footer">
                  <strong>{resource.downloads}</strong>
                  <button type="button" onClick={() => handleOpenResource(resource)}>Open</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  )
}

export default KnowledgeHub
