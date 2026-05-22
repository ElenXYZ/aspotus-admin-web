import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || data.title || 'Ошибка входа')
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('fullName', data.fullName)
      navigate('/', { replace: true })
    } catch {
      setError('Не удалось подключиться к серверу')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">Aspotus Admin</h1>
        <p className="login-subtitle">Войдите в панель управления</p>

        {error && <div className="login-error">{error}</div>}

        <label className="login-label">
          Логин
          <input
            className="login-input"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="yourlogin"
            required
            autoFocus
          />
        </label>

        <label className="login-label">
          Пароль
          <input
            className="login-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? 'Вход…' : 'Войти'}
        </button>
      </form>
    </div>
  )
}
