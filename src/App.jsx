import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { isUsersSectionBlocked } from './utils/auth.js'
import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Generations from './pages/Generations.jsx'
import Cars from './pages/Cars.jsx'
import Categories from './pages/Categories.jsx'
import Manufacturers from './pages/Manufacturers.jsx'
import Users from './pages/Users.jsx'
import Parts from './pages/Parts.jsx'
import Brands from './pages/Brands.jsx'
import Orders from './pages/Orders.jsx'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  const usersBlocked = isUsersSectionBlocked()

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
        <Route
          path="/users"
          element={usersBlocked ? <Navigate to="/" replace /> : <Users />}
        />
        <Route path="/categories" element={<Categories />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/generations" element={<Generations />} />
        <Route path="/manufacturers" element={<Manufacturers />} />
        <Route path="/parts" element={<Parts />} />
        <Route path="/orders" element={<Orders />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
