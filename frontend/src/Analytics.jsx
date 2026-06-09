import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Chart from 'chart.js/auto'
import './Analytics.css'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const API_URL = 'http://localhost:5000/api/analytics/stats'
const numberFormatter = new Intl.NumberFormat('en')

const formatNumber = (value) => numberFormatter.format(value || 0)

function Analytics() {
  const trendsCanvasRef = useRef(null)
  const usageCanvasRef = useRef(null)
  const [analyticsData, setAnalyticsData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchAnalytics = useCallback(async () => {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Analytics data could not be loaded right now.')
      }

      setAnalyticsData(data)
      setError('')
    } catch (analyticsError) {
      setError(analyticsError.message)
      setAnalyticsData(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(fetchAnalytics, 0)

    return () => window.clearTimeout(timeoutId)
  }, [fetchAnalytics])

  const metricCards = useMemo(() => {
    const totals = analyticsData?.totals || {}
    const topResource = analyticsData?.topDownloadedResources?.[0]
    const topCompany = analyticsData?.trackedCompanies?.[0]

    return [
      {
        title: 'Total Students',
        value: formatNumber(totals.totalUsers),
        change: `${formatNumber(totals.totalForumPosts)} forum posts`,
        description: 'Students registered across academic and placement modules.',
      },
      {
        title: 'Total Resources',
        value: formatNumber(totals.totalResourcesUploaded),
        change: `${formatNumber(totals.totalComments)} comments`,
        description: 'Notes, PDFs, PYQs, guides, and shared study material uploaded.',
      },
      {
        title: 'Most Downloaded Notes',
        value: topResource?.title || 'No resources yet',
        change: `${formatNumber(topResource?.count)} downloads`,
        description: 'Highest-download study asset from the knowledge hub.',
      },
      {
        title: 'Tracked Companies',
        value: formatNumber(totals.totalTrackedCompanies),
        change: topCompany ? `${topCompany.name}: ${formatNumber(topCompany.count)} tracks` : 'No companies yet',
        description: 'Companies currently tracked in the placement database.',
      },
    ]
  }, [analyticsData])

  useEffect(() => {
    if (!analyticsData) {
      return undefined
    }

    const chartTextColor = '#aebbd0'
    const chartGridColor = 'rgba(174, 187, 208, 0.14)'
    const monthlyActivity = analyticsData.charts?.monthlyActivity || { labels: [], data: [] }
    const moduleEngagement = analyticsData.charts?.moduleEngagement || { labels: [], data: [] }

    const trendsChart = new Chart(trendsCanvasRef.current, {
      type: 'line',
      data: {
        labels: monthlyActivity.labels,
        datasets: [
          {
            label: 'Platform activity',
            data: monthlyActivity.data,
            borderColor: '#7ee7d8',
            backgroundColor: 'rgba(126, 231, 216, 0.16)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#ffc857',
            pointBorderColor: '#08111f',
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: chartTextColor,
              font: { weight: '700' },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: chartTextColor },
            grid: { color: chartGridColor },
          },
          y: {
            ticks: { color: chartTextColor },
            grid: { color: chartGridColor },
          },
        },
      },
    })

    const usageChart = new Chart(usageCanvasRef.current, {
      type: 'bar',
      data: {
        labels: moduleEngagement.labels,
        datasets: [
          {
            label: 'Module engagement',
            data: moduleEngagement.data,
            backgroundColor: ['#7ee7d8', '#ffc857', '#9bbcff', '#ff9f7e', '#c9f27a'],
            borderRadius: 8,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: chartTextColor,
              font: { weight: '700' },
            },
          },
        },
        scales: {
          x: {
            ticks: { color: chartTextColor },
            grid: { display: false },
          },
          y: {
            ticks: { color: chartTextColor },
            grid: { color: chartGridColor },
          },
        },
      },
    })

    return () => {
      trendsChart.destroy()
      usageChart.destroy()
    }
  }, [analyticsData])

  return (
    <section className="dashboard-page analytics-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link className={item.label === 'Analytics' ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Insights refresh</span>
          <strong>{isLoading ? 'Loading campus analytics' : 'Campus analytics synced'}</strong>
          <p>{analyticsData ? `${formatNumber(analyticsData.totals.totalResourcesUploaded)} resources indexed` : 'MongoDB-backed insights'}</p>
        </div>
      </aside>

      <div className="dashboard-main analytics-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Analytics</p>
            <h1>Track learning, resources, and placement momentum.</h1>
          </div>
          <Link className="nav-cta" to="/dashboard">Dashboard</Link>
        </header>

        <section className="analytics-card-grid" aria-label="Analytics summary cards">
          {metricCards.map((card) => (
            <article className="analytics-card" key={card.title}>
              <span>{card.title}</span>
              <strong>{card.value}</strong>
              <p className="analytics-change">{card.change}</p>
              <p>{card.description}</p>
            </article>
          ))}
        </section>

        {isLoading && <p className="auth-switch" role="status">Loading analytics data...</p>}
        {error && <p className="auth-switch" role="alert">We could not load analytics right now. {error}</p>}

        <section className="analytics-chart-grid">
          <article className="chart-card" aria-label="Placement preparation trends">
            <div className="analytics-section-heading">
              <p className="eyebrow">Placement preparation trends</p>
              <h2>Monthly prep activity</h2>
            </div>
            <div className="chart-frame">
              <canvas ref={trendsCanvasRef}></canvas>
            </div>
          </article>

          <article className="chart-card" aria-label="Resource usage graph">
            <div className="analytics-section-heading">
              <p className="eyebrow">Resource usage graph</p>
              <h2>Module engagement</h2>
            </div>
            <div className="chart-frame">
              <canvas ref={usageCanvasRef}></canvas>
            </div>
          </article>
        </section>

        <section className="analytics-list-grid">
          <article className="analytics-list-card">
            <div className="analytics-section-heading">
              <p className="eyebrow">Most downloaded notes</p>
              <h2>Top study assets</h2>
            </div>
            <div className="analytics-list">
              {(analyticsData?.topDownloadedResources || []).length > 0 ? (
                analyticsData.topDownloadedResources.map((note) => (
                <div key={note.title}>
                  <span>{note.title}</span>
                  <strong>{formatNumber(note.count)}</strong>
                </div>
                ))
              ) : (
                <div>
                  <span>No resources uploaded yet</span>
                  <strong>0</strong>
                </div>
              )}
            </div>
          </article>

          <article className="analytics-list-card">
            <div className="analytics-section-heading">
              <p className="eyebrow">Most viewed companies</p>
              <h2>Placement demand</h2>
            </div>
            <div className="analytics-list">
              {(analyticsData?.trackedCompanies || []).length > 0 ? (
                analyticsData.trackedCompanies.map((company) => (
                <div key={company.name}>
                  <span>{company.name}</span>
                  <strong>{formatNumber(company.count)}</strong>
                </div>
                ))
              ) : (
                <div>
                  <span>No companies tracked yet</span>
                  <strong>0</strong>
                </div>
              )}
            </div>
          </article>
        </section>
      </div>
    </section>
  )
}

export default Analytics
