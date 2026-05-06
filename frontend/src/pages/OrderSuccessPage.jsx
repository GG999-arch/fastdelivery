import { Link, useLocation } from 'react-router-dom'

export default function OrderSuccessPage() {
  const location = useLocation()
  const orderId = location.state?.orderId

  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="w-24 h-24 bg-green-500/10 border-2 border-green-500/30 rounded-full
                       flex items-center justify-center mx-auto mb-8 animate-bounce-in">
        <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h1 className="font-display font-bold text-4xl text-white mb-4">
        Замовлення прийнято! 🎉
      </h1>
      <p className="text-gray-400 text-lg mb-3">
        Дякуємо за замовлення! Наш оператор зв'яжеться з вами найближчим часом для підтвердження.
      </p>
      {orderId && (
        <p className="text-gray-600 text-sm mb-8 font-mono">
          ID замовлення: {orderId}
        </p>
      )}

      <div className="bg-dark-800 border border-dark-700 rounded-2xl p-6 mb-8 text-left">
        <div className="flex items-center gap-3 text-gray-300">
          <span className="text-2xl">🏍️</span>
          <div>
            <p className="font-semibold">Очікувана доставка: 30–45 хвилин</p>
            <p className="text-gray-500 text-sm">Залежить від завантаженості кухні</p>
          </div>
        </div>
      </div>

      <Link to="/" className="btn-primary">← Повернутись до меню</Link>
    </div>
  )
}
