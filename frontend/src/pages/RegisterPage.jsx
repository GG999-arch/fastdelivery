import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) {
      setError('Пароль має бути не менше 6 символів')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await registerUser(form)
      login(res.data.user, res.data.token)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Помилка реєстрації')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-brand-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="font-display font-bold text-2xl text-white">F</span>
          </div>
          <h1 className="font-display font-bold text-3xl text-white">Реєстрація</h1>
          <p className="text-gray-400 mt-2">Створіть акаунт для швидшого замовлення</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Ім'я *</label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="Іван Іваненко" className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange}
                placeholder="ivan@example.com" className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Пароль * (мін. 6 символів)</label>
              <input name="password" type="password" value={form.password} onChange={handleChange}
                placeholder="••••••••" className="input-field" required />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Телефон</label>
              <input name="phone" value={form.phone} onChange={handleChange}
                placeholder="+38 (050) 000-00-00" className="input-field" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Адреса доставки</label>
              <input name="address" value={form.address} onChange={handleChange}
                placeholder="вул. Шевченка 1, кв. 5" className="input-field" />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-2">
              {loading ? 'Реєструємось...' : 'Зареєструватись'}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Вже є акаунт?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">
              Увійти
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
