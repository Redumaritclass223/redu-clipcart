import { useState } from 'react'

export default function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <main style={{ backgroundColor: '#111827', minHeight: '100vh' }}>
      <h1 style={{ color: '#7DD3FC' }}>Redu ClipCart</h1>
      <p style={{ color: '#F9FAFB' }}>Cart: {cartCount}</p>
      <p style={{ color: '#F9FAFB' }}>Total: ${(cartCount * 25).toFixed(2)}</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
        <button
          onClick={() => setCartCount(count => count + 1)}
          style={{ backgroundColor: '#7DD3FC', color: '#111827' }}
        >
          Add to Cart
        </button>
        <button
          onClick={() => setCartCount(count => Math.max(0, count - 1))}
          disabled={cartCount === 0}
        >
          Remove from Cart
        </button>
      </div>

      <article>
        <h2 style={{ color: '#F9FAFB' }}>Wireless Headphones</h2>
        <p style={{ color: '#F9FAFB' }}>Over-ear headphones for music, calls, and everyday listening.</p>
        <p style={{ color: '#F9FAFB' }}>$25.00</p>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <img src="/public/headphone.webp" controls width="280" />
          <img src="/public/headphone2.avif" controls width="280" />
        </div>
      </article>
    </main>
  )
}