import { useState } from 'react'
import './App.css'
import Login from './pages/Auth/Login'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/Auth/Signup'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup/>} />
    </Routes>
  )
}

export default App
