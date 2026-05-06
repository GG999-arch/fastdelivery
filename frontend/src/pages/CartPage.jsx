import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-6">🛒</div>
        <h2 className="font-display font-bold text-3xl text-white mb-3">Кошик порожній</h2>
        <p className="text-gray-400 mb-8">Додайте щось смачне з нашого меню!</p>
        <Link to="/" className="btn-primary">← Повернутись до меню</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display font-bold text-3xl text-white">Ваш кошик</h1>
        <button onClick={clearCart} className="text-gray-500 hover:text-red-400 text-sm transition-colors">
          Очистити все
        </button>
      </div>

      {/* Items */}
      <div className="space-y-3 mb-8">
        {items.map(item => (
          <div key={item._id} className="card p-4 flex items-center gap-4">
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate">{item.name}</h3>
              <p className="text-brand-400 font-bold">₴{item.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                className="w-8 h-8 rounded-lg bg-dark-700 hover:bg-dark-600 text-white font-bold
                            flex items-center justify-center transition-colors"
              >−</button>
              <span className="w-6 text-center font-semibold text-white">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                className="w-8 h-8 rounded-lg bg-dark-700 hover:bg-dark-600 text-white font-bold
                            flex items-center justify-center transition-colors"
              >+</button>
            </div>
            <div className="text-right">
              <p className="font-bold text-white w-20">₴{item.price * item.quantity}</p>
              <button
                onClick={() => removeItem(item._id)}
                className="text-gray-600 hover:text-red-400 text-xs transition-colors mt-1"
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-dark-800 border border-dark-700 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-400">Разом:</span>
          <span className="font-display font-bold text-2xl text-brand-400">₴{totalPrice}</span>
        </div>
        <Link to="/checkout" className="btn-primary w-full block text-center">
          Оформити замовлення →
        </Link>
        <Link to="/" className="btn-secondary w-full block text-center mt-3">
          ← Продовжити вибір
        </Link>
      </div>
    </div>
  )
}
