import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './Layout.css'

const navItems = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/brands', label: 'Brands' },
  { to: '/models', label: 'Models' },
  { to: '/generations', label: 'Generations' },
  { to: '/cars', label: 'Cars' },
  { to: '/categories', label: 'Categories' },
  { to: '/manufacturers', label: 'Manufacturers' },
  { to: '/parts', label: 'Parts' },
  { to: '/users', label: 'Пользователи' },
]

export default function Layout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Aspotus Admin</h2>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <span className="topbar-title">Admin Panel</span>
          <div className="topbar-right">
            <span className="topbar-user">{localStorage.getItem('fullName')}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
