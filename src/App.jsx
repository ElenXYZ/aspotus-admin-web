import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Users from './pages/Users.jsx'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/brands" element={<div>Brands — coming soon</div>} />
        <Route path="/models" element={<div>Models — coming soon</div>} />
        <Route path="/generations" element={<div>Generations — coming soon</div>} />
        <Route path="/cars" element={<div>Cars — coming soon</div>} />
        <Route path="/categories" element={<div>Categories — coming soon</div>} />
        <Route path="/manufacturers" element={<div>Manufacturers — coming soon</div>} />
        <Route path="/parts" element={<div>Parts — coming soon</div>} />
        <Route path="/users" element={<Users />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
