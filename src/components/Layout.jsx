import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './Layout.css'
import { isUsersSectionBlocked } from '../utils/auth.js'

const navItems = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/users', label: 'Пользователи' },
    { to: '/categories', label: 'Категории' },
    { to: '/cars', label: 'Автомобили' },
    { to: '/brands', label: 'Бренды и модели' },
    { to: '/generations', label: 'Поколения' },
    { to: '/manufacturers', label: 'Производители' },
    { to: '/parts', label: 'Запчасти' },
    { to: '/orders', label: 'Заказы' },
]

export default function Layout() {
  const navigate = useNavigate()
  const usersBlocked = isUsersSectionBlocked()
  const visibleNavItems = usersBlocked
    ? navItems.filter((item) => item.to !== '/users')
    : navItems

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
          {visibleNavItems.map((item) => (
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
