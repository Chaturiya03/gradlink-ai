import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './DiscussionForum.css'

const navItems = [
  { label: 'Overview', path: '/dashboard' },
  { label: 'Knowledge Hub', path: '/knowledge-hub' },
  { label: 'Placement Hub', path: '/placement-hub' },
  { label: 'Resume Analyzer', path: '/resume-analyzer' },
  { label: 'Forum', path: '/discussion-forum' },
  { label: 'Analytics', path: '/analytics' },
]

const API_URL = 'http://localhost:5000/api/forum'

const formatPostedAt = (dateValue) => {
  if (!dateValue) {
    return 'Recently'
  }

  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  const elapsedSeconds = Math.round((new Date(dateValue).getTime() - Date.now()) / 1000)
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]

  for (const [unit, secondsInUnit] of units) {
    if (Math.abs(elapsedSeconds) >= secondsInUnit) {
      return formatter.format(Math.round(elapsedSeconds / secondsInUnit), unit)
    }
  }

  return 'Just now'
}

const normalizePost = (post) => ({
  id: post._id,
  author: post.author?.name || post.author?.email || 'Campus member',
  tag: post.tags?.[0] || 'General',
  title: post.title,
  body: post.body,
  likes: post.likes?.length || 0,
  comments: post.replies || [],
  postedAt: formatPostedAt(post.createdAt),
})

function DiscussionForum() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('General')
  const [body, setBody] = useState('')
  const [commentDrafts, setCommentDrafts] = useState({})
  const [error, setError] = useState('')

  const getAuthHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  })

  const fetchPosts = useCallback(async () => {
    try {
      const response = await fetch(API_URL, {
        headers: getAuthHeaders(),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load discussions.')
      }

      setPosts(data.map(normalizePost))
      setError('')
    } catch (fetchError) {
      setError(fetchError.message)
      setPosts([])
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(fetchPosts, 0)

    return () => window.clearTimeout(timeoutId)
  }, [fetchPosts])

  const recentDiscussions = useMemo(
    () =>
      posts.slice(0, 5).map((post) => ({
        id: post.id,
        title: post.title,
        meta: `${post.comments.length} comments, ${post.postedAt}`,
      })),
    [posts],
  )

  const createPost = async (event) => {
    event.preventDefault()

    if (!title.trim() || !body.trim()) {
      return
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          tags: [tag],
        }),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to publish post.')
      }

      setTitle('')
      setBody('')
      setTag('General')
      fetchPosts()
    } catch (createError) {
      setError(createError.message)
    }
  }

  const likePost = async (postId) => {
    try {
      const response = await fetch(`${API_URL}/${postId}/like`, {
        method: 'POST',
        headers: getAuthHeaders(),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update like.')
      }

      fetchPosts()
    } catch (likeError) {
      setError(likeError.message)
    }
  }

  const addComment = async (event, postId) => {
    event.preventDefault()

    const draft = commentDrafts[postId]?.trim()
    if (!draft) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${postId}/replies`, {
        method: 'POST',
        headers: {
          ...getAuthHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ body: draft }),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add comment.')
      }

      setCommentDrafts((currentDrafts) => ({ ...currentDrafts, [postId]: '' }))
      fetchPosts()
    } catch (commentError) {
      setError(commentError.message)
    }
  }

  return (
    <section className="dashboard-page forum-page">
      <aside className="dashboard-sidebar">
        <Link className="brand" to="/" aria-label="GradLink AI home">
          <span className="brand-mark">G</span>
          <span>GradLink AI</span>
        </Link>

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link className={item.label === 'Forum' ? 'active' : ''} to={item.path} key={item.label}>
              <span>{item.label.charAt(0)}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-panel">
          <span>Community pulse</span>
          <strong>{posts.length} active discussions</strong>
          <p>{posts.reduce((total, post) => total + post.comments.length, 0)} replies shared</p>
        </div>
      </aside>

      <div className="dashboard-main forum-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Discussion forum</p>
            <h1>Ask, answer, and learn with your campus network.</h1>
          </div>
          <Link className="nav-cta" to="/dashboard">Dashboard</Link>
        </header>

        <div className="forum-layout">
          <main className="forum-feed">
            <section className="create-post-card" aria-label="Create post">
              <div className="forum-section-heading">
                <p className="eyebrow">Create post</p>
                <h2>Start a useful discussion</h2>
              </div>

              <form className="post-form" onSubmit={createPost}>
                <div className="post-form-grid">
                  <label>
                    <span>Title</span>
                    <input
                      type="text"
                      placeholder="Ask a question or share an update..."
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                    />
                  </label>

                  <label>
                    <span>Topic</span>
                    <select value={tag} onChange={(event) => setTag(event.target.value)}>
                      <option>General</option>
                      <option>Academics</option>
                      <option>Placements</option>
                      <option>Projects</option>
                      <option>Internships</option>
                    </select>
                  </label>
                </div>

                <label>
                  <span>Post</span>
                  <textarea
                    placeholder="Add context, what you tried, or the help you need..."
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                  ></textarea>
                </label>

                <button type="submit">Publish Post</button>
              </form>
            </section>

            <section className="posts-section" aria-label="View posts">
              <div className="forum-section-heading">
                <p className="eyebrow">View posts</p>
                <h2>{posts.length} campus discussions</h2>
              </div>

              {error && <p className="auth-switch" role="alert">{error}</p>}

              <div className="post-list">
                {posts.length > 0 ? posts.map((post) => (
                  <article className="post-card" id={`post-${post.id}`} key={post.id}>
                    <div className="post-card-top">
                      <div>
                        <span className="post-tag">{post.tag}</span>
                        <h3>{post.title}</h3>
                      </div>
                      <span>{post.postedAt}</span>
                    </div>

                    <p>{post.body}</p>

                    <div className="post-meta">
                      <span>{post.author}</span>
                      <button type="button" onClick={() => likePost(post.id)}>
                        Like Post, {post.likes}
                      </button>
                    </div>

                    <div className="comment-section" aria-label={`Comments for ${post.title}`}>
                      <h4>Comment Section</h4>
                      <div className="comment-list">
                        {post.comments.length > 0 ? (
                          post.comments.map((comment) => <p key={comment._id}>{comment.body}</p>)
                        ) : (
                          <p>No comments yet. Add the first one.</p>
                        )}
                      </div>

                      <form className="comment-form" onSubmit={(event) => addComment(event, post.id)}>
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={commentDrafts[post.id] || ''}
                          onChange={(event) =>
                            setCommentDrafts((currentDrafts) => ({
                              ...currentDrafts,
                              [post.id]: event.target.value,
                            }))
                          }
                        />
                        <button type="submit">Comment</button>
                      </form>
                    </div>
                  </article>
                )) : (
                  <article className="post-card">
                    <p>No discussions yet. Be the first to start a conversation.</p>
                  </article>
                )}
              </div>
            </section>
          </main>

          <aside className="recent-discussions" aria-label="Recent discussions sidebar">
            <div className="forum-section-heading">
              <p className="eyebrow">Recent discussions</p>
              <h2>Live campus threads</h2>
            </div>

            <div className="recent-list">
              {recentDiscussions.length > 0 ? recentDiscussions.map((discussion) => (
                <a href={`#post-${discussion.id}`} key={discussion.id}>
                  <strong>{discussion.title}</strong>
                  <span>{discussion.meta}</span>
                </a>
              )) : (
                <span>No discussions yet.</span>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default DiscussionForum
