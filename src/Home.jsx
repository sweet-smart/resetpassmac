import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className="bg-white p-4 rounded w-25 text-center">
        <h2 className="mb-4">Welcome</h2>
        <Link to="/register" className="btn btn-primary w-100 rounded-0 mb-2">
          Sign Up
        </Link>
        <Link to="/login" className="btn btn-success w-100 rounded-0">
          Login
        </Link>
      </div>
    </div>
  )
}

export default Home