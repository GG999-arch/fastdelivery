import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { createOrder } from '../services/api'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    customerName: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    comment: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-lg mb-6">Кошик порожній. Спочатку додайте страви.</p>
        <Link to="/" className="btn-primary">← До меню</Link>
      </div>
    )
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.customerName || !form.phone || !form.address) {
      setError("Будь ласка, заповніть всі обов'язкові поля")
      return
    }

    setLoading(true)
    setError(null)
    try {
      const orderData = {
        customerName: form.customerName,
        phone: form.phone,
        address: form.address,
        comment: form.comment,
        items: items.map(i => ({
          product: i._id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        totalAmount: totalPrice,
        userId: user?.id || null,
      }

      const res = await createOrder(orderData)
      clearCart()
      navigate('/order-success', { state: { orderId: res.data.data._id } })
    } catch (err) {
      setError(err.response?.data?.message || 'Помилка при оформленні замовлення')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display font-bold text-3xl text-white mb-8">Оформлення замовлення</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Form */}
        <div>
          <h2 className="font-display font-semibold text-xl text-white mb-5">Дані доставки</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Ваше ім'я *</label>
              <input
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Іван Іваненко"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Телефон *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+38 (050) 000-00-00"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Адреса доставки *</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="вул. Шевченка 1, кв. 5"
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Коментар до замовлення</label>
              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Без цибулі, зателефонуйте за 5 хвилин..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full text-base py-4 mt-2">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Відправляємо...
                </span>
              ) : '🚀 Замовити'}
            </button>
          </form>
        </div>

        {/* Order summary */}
        <div>
          <h2 className="font-display font-semibold text-xl text-white mb-5">Ваше замовлення</h2>
          <div className="bg-dark-800 border border-dark-700 rounded-2xl p-5">
            <div className="space-y-3 mb-5">
              {items.map(item => (
                <div key={item._id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{item.name}</p>
                    <p className="text-gray-500 text-xs">{item.quantity} × ₴{item.price}</p>
                  </div>
                  <p className="text-white font-semibold text-sm">₴{item.quantity * item.price}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-dark-600 pt-4 flex justify-between">
              <span className="text-gray-400 font-medium">Всього:</span>
              <span className="text-brand-400 font-display font-bold text-xl">₴{totalPrice}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
