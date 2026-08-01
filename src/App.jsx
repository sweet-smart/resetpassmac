import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Signup from './Signup'
import Login from './Login'
import Dashboard from './Dashboard'
import ForgotPassword from './ForgotPassoword'
import ResetPassword from './ResetPassword'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset_password/:id/:token" element={<ResetPassword />} />
    </Routes>
  )
}

export default App