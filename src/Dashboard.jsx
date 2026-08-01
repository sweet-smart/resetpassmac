import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Dashboard() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  axios.defaults.withCredentials = true

  useEffect(() => {
    axios.get('http://localhost:3001/dashboard')
      .then(res => {
        if (res.data.Status === 'Success') {
          setUser(res.data.user)
        } else {
          navigate('/login')
        }
      })
      .catch(() => navigate('/login'))
  }, [navigate])

  const handleLogout = () => {
    axios.get('http://localhost:3001/logout')
      .then(() => {
        navigate('/login')
      })
      .catch(err => console.log(err))
  }

  if (!user) return null

  return (
    <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className="bg-white p-4 rounded w-50 text-center">
        <h2 className="mb-3">Dashboard</h2>
        <h5 className="mb-4">Welcome, {user.name}!</h5>
        <p className="text-muted">{user.email}</p>
        <button onClick={handleLogout} className="btn btn-danger w-25 rounded-0">
          Logout
        </button>
      </div>
    </div>
  )
}

export default Dashboard