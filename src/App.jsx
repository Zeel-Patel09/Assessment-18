import { useState, createContext, useContext } from 'react'
import './App.css'

const AuthContext = createContext()

const USERS = {
  'admin@example.com': { password: 'admin123', name: 'Admin User', role: 'admin' },
  'user@example.com': { password: 'user123', name: 'Regular User', role: 'user' },
}

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = USERS[email]
    if (user && user.password === password) onLogin({ email, name: user.name, role: user.role })
    else setError('Invalid credentials')
  }

  return (
    <div className="role-login">
      <form onSubmit={handleSubmit}>
        <h1>Role-Based Login</h1>
        <p className="hint">Admin: admin@example.com / admin123<br/>User: user@example.com / user123</p>
        {error && <p className="error">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

function AdminDashboard() {
  const { user, logout } = useContext(AuthContext)
  return (
    <div className="role-dash admin-dash">
      <header>
        <div>
          <h1>🛡 Admin Dashboard</h1>
          <span className="badge admin">Admin</span>
        </div>
        <div className="header-right">
          <span>{user.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <div className="dash-grid">
        <div className="dash-card"><h3>Manage Users</h3><p>5,284 total users</p><button>View All</button></div>
        <div className="dash-card"><h3>System Settings</h3><p>Configure app settings</p><button>Configure</button></div>
        <div className="dash-card"><h3>Analytics</h3><p>Full access to all reports</p><button>View Reports</button></div>
        <div className="dash-card"><h3>Content Moderation</h3><p>23 items pending review</p><button>Review</button></div>
      </div>
      <div className="admin-only">
        <h3>⚠️ Admin-Only Section</h3>
        <p>This section is only visible to administrators.</p>
      </div>
    </div>
  )
}

function UserDashboard() {
  const { user, logout } = useContext(AuthContext)
  return (
    <div className="role-dash user-dash">
      <header>
        <div>
          <h1>👤 User Dashboard</h1>
          <span className="badge user">User</span>
        </div>
        <div className="header-right">
          <span>{user.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <div className="dash-grid">
        <div className="dash-card"><h3>My Profile</h3><p>View and edit your profile</p><button>Edit</button></div>
        <div className="dash-card"><h3>My Orders</h3><p>3 recent orders</p><button>View Orders</button></div>
        <div className="dash-card"><h3>Messages</h3><p>2 unread messages</p><button>Read</button></div>
      </div>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState(null)
  const login = (u) => setUser(u)
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {!user ? (
        <LoginPage onLogin={login} />
      ) : user.role === 'admin' ? (
        <AdminDashboard />
      ) : (
        <UserDashboard />
      )}
    </AuthContext.Provider>
  )
}
