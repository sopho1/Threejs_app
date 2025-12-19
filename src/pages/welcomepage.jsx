import React, { useEffect, useState, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'
import ThreeScene from '../ThreeScene'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [allUsers, setAllUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('created_at')
  const [sortAsc, setSortAsc] = useState(false)

  const COLORS = ['#4f8cff', '#ff6b6b', '#facc15', '#34d399']
  const ROLES = ['admin', 'user']

  const filteredUsers = useMemo(() => {
    let data = allUsers.filter(
      u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    )
    data.sort((a, b) => {
      if (sortKey === 'name' || sortKey === 'email' || sortKey === 'role') {
        return sortAsc
          ? a[sortKey].localeCompare(b[sortKey])
          : b[sortKey].localeCompare(a[sortKey])
      } else {
        return sortAsc
          ? new Date(a[sortKey]) - new Date(b[sortKey])
          : new Date(b[sortKey]) - new Date(a[sortKey])
      }
    })
    return data
  }, [allUsers, search, sortKey, sortAsc])

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return navigate('/signin')
      setUser(user)

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) console.error(error)
      else setProfile(data)

      if (data?.role === 'admin') {
        const { data: users, error: usersError } = await supabase
          .from('profiles')
          .select('*')
        if (usersError) console.error(usersError)
        else setAllUsers(users)
      }

      setLoading(false)
    }

    fetchUser()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/signin')
  }

  const deleteUser = async id => {
    if (!window.confirm('Are you sure you want to delete this user?')) return
    const { error } = await supabase.from('profiles').delete().eq('id', id)
    if (error) alert(error.message)
    else setAllUsers(allUsers.filter(u => u.id !== id))
  }

  const updateRole = async (id, newRole) => {
    const { error } = await supabase.from('profiles').update({ role: newRole }).eq('id', id)
    if (error) alert(error.message)
    else {
      setAllUsers(allUsers.map(u => (u.id === id ? { ...u, role: newRole } : u)))
    }
  }

  const resetPassword = async email => {
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) alert(error.message)
    else alert(`Password reset link sent to ${email}`)
  }

  const toggleSort = key => {
    if (sortKey === key) setSortAsc(!sortAsc)
    else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  const adminStats = useMemo(() => {
    return allUsers.reduce((acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1
      return acc
    }, {})
  }, [allUsers])

  const pieData = Object.keys(adminStats).map(key => ({
    name: key,
    value: adminStats[key],
  }))

  const lineData = useMemo(() => {
    const counts = {}
    allUsers.forEach(u => {
      const date = new Date(u.created_at).toLocaleDateString()
      counts[date] = (counts[date] || 0) + 1
    })
    return Object.entries(counts)
      .map(([date, value]) => ({ date, value }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [allUsers])

  if (loading)
    return (
      <p style={{ color: '#fff', textAlign: 'center', marginTop: 80 }}>
        Loading...
      </p>
    )

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0a0c12',
        color: '#e5e7eb',
        fontFamily: 'sans-serif',
        overflowX: 'hidden',
      }}
    >
      {/* Hero / 3D Scene */}
      <div style={{ position: 'relative', width: '100%', height: '50vh' }}>
        <ThreeScene />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            padding: '0 24px',
          }}
        >
          <h1 style={{ fontSize: 48, marginBottom: 16 }}>
            Welcome, {profile.name}!
          </h1>
          <p style={{ fontSize: 20, opacity: 0.8, marginBottom: 24 }}>
            Your dashboard overview
          </p>
          <button
            onClick={handleLogout}
            style={{
              marginTop: 24,
              padding: '12px 32px',
              borderRadius: 12,
              background: '#4f8cff',
              border: 'none',
              color: '#fff',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Admin Section */}
      {profile.role === 'admin' && (
        <section style={{ padding: '60px 24px', maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontSize: 36, textAlign: 'center', marginBottom: 24 }}>
            Admin Dashboard
          </h2>

          {/* Charts & Summary Cards */}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 48 }}>
            <div style={{ flex: '1 1 200px', padding: 24, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
              <h3>Total Users</h3>
              <p style={{ fontSize: 24, fontWeight: 'bold' }}>{allUsers.length}</p>
            </div>
            <div style={{ flex: '1 1 200px', padding: 24, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
              <h3>Total Admins</h3>
              <p style={{ fontSize: 24, fontWeight: 'bold' }}>{allUsers.filter(u => u.role === 'admin').length}</p>
            </div>
          </div>

          {/* Charts */}
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 48 }}>
            <div style={{ width: 300, height: 300 }}>
              <h4 style={{ textAlign: 'center' }}>Roles Distribution</h4>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ width: 500, height: 300 }}>
              <h4 style={{ textAlign: 'center' }}>Registrations Over Time</h4>
              <ResponsiveContainer>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <ChartTooltip />
                  <Legend />
                  <Line type="monotone" dataKey="value" stroke="#4f8cff" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Users Table */}
          <div style={{ marginBottom: 48 }}>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', marginBottom: 16, width: '100%', maxWidth: 400 }}
            />
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                    {['name', 'email', 'role', 'created_at', 'actions'].map(key => (
                      <th key={key} style={{ padding: '12px 8px', cursor: key !== 'actions' ? 'pointer' : 'default' }} onClick={() => key !== 'actions' && toggleSort(key)}>
                        {key.replace('_', ' ').toUpperCase()}
                        {sortKey === key ? (sortAsc ? ' ▲' : ' ▼') : ''}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <td style={{ padding: '12px 8px' }}>{u.name}</td>
                      <td style={{ padding: '12px 8px' }}>{u.email}</td>
                      <td style={{ padding: '12px 8px' }}>
                        {profile.role === 'admin' ? (
                          <select value={u.role} onChange={e => updateRole(u.id, e.target.value)} style={{ padding: 4, borderRadius: 6 }}>
                            {ROLES.map(r => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                        ) : (
                          u.role
                        )}
                      </td>
                      <td style={{ padding: '12px 8px' }}>{new Date(u.created_at).toLocaleDateString()}</td>
                      <td style={{ padding: '12px 8px', display: 'flex', gap: 8 }}>
                        {profile.role === 'admin' && (
                          <>
                            <button
                              onClick={() => deleteUser(u.id)}
                              style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#ff6b6b', color: '#fff', cursor: 'pointer' }}
                            >
                              Delete
                            </button>
                            <button
                              onClick={() => resetPassword(u.email)}
                              style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#facc15', color: '#000', cursor: 'pointer' }}
                            >
                              Reset PW
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Normal User Stats */}
      {profile.role !== 'admin' && (
        <section style={{ padding: '60px 24px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 36, marginBottom: 24 }}>Your Dashboard</h2>
          <p style={{ fontSize: 18, color: '#cbd5e1' }}>You can view stats here but cannot manage users.</p>
        </section>
      )}

      <footer style={{ textAlign: 'center', padding: '32px 24px', fontSize: 14, color: '#9ca3af' }}>
        © {new Date().getFullYear()} Black Lion — Built with Three.js & React
      </footer>
    </div>
  )
}
