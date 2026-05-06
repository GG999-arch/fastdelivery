import { useState, useEffect } from 'react'
import { getProducts } from '../services/api'
import ProductCard from '../components/ProductCard'

const CATEGORIES = ['Всі', 'Піца', 'Бургери', 'Суші', 'Паста', 'Салати', 'Напої', 'Десерти']

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('Всі')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await getProducts()
      setProducts(res.data.data)
    } catch (err) {
      setError('Не вдалося завантажити меню. Переконайтеся, що сервер запущений.')
    } finally {
      setLoading(false)
    }
  }

  const filtered = activeCategory === 'Всі'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-dark-800 p-8 md:p-12 mb-10">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #f97316 0%, transparent 60%), radial-gradient(circle at 80% 20%, #ea580c 0%, transparent 50%)' }} />
        <div className="relative z-10">
          <p className="text-brand-300 font-semibold text-sm uppercase tracking-widest mb-2">
            🔥 Доставка за 30 хвилин
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-3 leading-tight">
            Смачна їжа<br />прямо до вас
          </h1>
          <p className="text-brand-200 text-lg max-w-md">
            Свіжі інгредієнти, гаряча їжа, швидка доставка. Замовте прямо зараз!
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200
              ${activeCategory === cat
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                : 'bg-dark-700 text-gray-300 hover:bg-dark-600 hover:text-white border border-dark-600'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-44 bg-dark-700" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-dark-700 rounded w-3/4" />
                <div className="h-3 bg-dark-700 rounded w-full" />
                <div className="h-3 bg-dark-700 rounded w-2/3" />
                <div className="flex justify-between items-center pt-2">
                  <div className="h-6 bg-dark-700 rounded w-16" />
                  <div className="h-9 bg-dark-700 rounded w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-red-400 text-lg font-medium mb-2">{error}</p>
          <button onClick={fetchProducts} className="btn-primary mt-4">Спробувати знову</button>
        </div>
      )}

      {/* Products grid */}
      {!loading && !error && (
        <>
          <p className="text-gray-500 text-sm mb-6">
            {filtered.length} {filtered.length === 1 ? 'позиція' : 'позицій'} у меню
          </p>
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <div className="text-5xl mb-4">🍽️</div>
              <p>У цій категорії поки що немає страв</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
