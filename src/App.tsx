import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { filters, looks, type Product } from './data'

type CartItem = { product: Product; quantity: number }

const money = (value: number) => '$' + value.toLocaleString('en-US')
const total = (products: Product[]) => products.reduce((sum, item) => sum + item.price, 0)

export default function App() {
  const [activeId, setActiveId] = useState(1)
  const [filter, setFilter] = useState('EVERYONE')
  const [panelOpen, setPanelOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState<CartItem[]>([])
  const [saved, setSaved] = useState<number[]>([])
  const [mobileMenu, setMobileMenu] = useState(false)
  const [addedId, setAddedId] = useState<string | null>(null)

  const visibleLooks = useMemo(() => {
    if (filter === 'EVERYONE' || filter === 'ALL' || filter === 'WOMEN' || filter === 'MEN') return looks
    return looks.filter((look) => look.category === filter)
  }, [filter])
  const activeIndex = Math.max(0, visibleLooks.findIndex((look) => look.id === activeId))
  const active = visibleLooks[activeIndex] ?? visibleLooks[0]
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const chooseLook = (id: number) => {
    setActiveId(id)
    setPanelOpen(false)
  }
  const addToCart = (product: Product) => {
    setCart((current) => {
      const found = current.find((item) => item.product.id === product.id)
      return found
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }]
    })
    setAddedId(product.id)
    window.setTimeout(() => setAddedId(null), 1300)
  }
  const addFullLook = () => active.products.forEach(addToCart)
  const updateQuantity = (id: string, delta: number) => {
    setCart((current) => current
      .map((item) => item.product.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0))
  }
  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const move = (direction: number) => {
    if (!visibleLooks.length) return
    const next = (activeIndex + direction + visibleLooks.length) % visibleLooks.length
    chooseLook(visibleLooks[next].id)
  }

  if (!active) return null

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="wordmark" onClick={() => { setFilter('EVERYONE'); chooseLook(1) }} aria-label="ASO Runway home">
          <span>ASO</span><i>RUNWAY</i><sup>®</sup>
        </button>
        <nav className="desktop-nav">
          <button className="nav-link active">THE SHOW <span className="nav-dot" /></button>
          <button className="nav-link" onClick={() => setPanelOpen(true)}>SHOP THE LOOK</button>
          <button className="nav-link" onClick={() => setFilter('EVERYONE')}>DESIGNERS</button>
          <button className="nav-link">ABOUT ASO</button>
        </nav>
        <div className="top-actions">
          <span className="season-label">LAGOS · SS / 26</span>
          <button className="icon-button cart-trigger" onClick={() => setCartOpen(true)} aria-label="Open shopping bag">
            <ShoppingBag size={18} strokeWidth={1.5} /><span>BAG ({cartCount})</span>
            {cartCount > 0 && <b className="cart-dot" />}
          </button>
          <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu size={20} /></button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenu && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          <button onClick={() => { setMobileMenu(false); setPanelOpen(true) }}>SHOP THE LOOK</button>
          <button onClick={() => { setMobileMenu(false); setFilter('EVERYONE') }}>DESIGNERS</button>
          <button onClick={() => setMobileMenu(false)}>ABOUT ASO</button>
        </motion.div>}
      </AnimatePresence>

      <section className="intro-row">
        <div className="eyebrow"><span className="live-dot" /> DIGITAL FASHION SHOW <span className="eyebrow-line" /> VOL. 01 — 2026</div>
        <div className="intro-right">A NEW PERSPECTIVE ON AFRICAN DESIGN <ArrowUpRight size={13} /></div>
      </section>

      <section className="runway-section">
        <div className="runway-heading">
          <div>
            <p className="section-kicker">THE COLLECTION / 001—008</p>
            <h1>Walk the <em>runway.</em></h1>
          </div>
          <p className="heading-note">Discover the looks. Meet the makers.<br />Shop every piece, straight from the show.</p>
        </div>

        <div className="runway-stage">
          <div className="stage-topline"><span>ASO / RUNWAY</span><span>SCROLL TO EXPLORE <ArrowDown size={12} /></span><span>01 — 08</span></div>
          <div className="stage-content">
            <div className="stage-side-copy">
              <span className="vertical-label">LAGOS FASHION WEEK / DIGITAL EDITION</span>
              <span className="side-index">0{active.id}<i> / 08</i></span>
            </div>
            <button className="stage-arrow stage-arrow-left" onClick={() => move(-1)} aria-label="Previous look"><ArrowLeft size={18} /></button>
            <div className="model-track">
              {visibleLooks.map((look, index) => {
                const offset = index - activeIndex
                const isActive = look.id === active.id
                return (
                  <motion.button
                    key={look.id}
                    className={`model-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => chooseLook(look.id)}
                    animate={{ x: offset * 164, scale: isActive ? 1 : Math.max(0.58, 0.82 - Math.abs(offset) * 0.055), opacity: isActive ? 1 : Math.max(0.12, 0.62 - Math.abs(offset) * 0.14), filter: isActive ? 'blur(0px)' : `blur(${Math.min(2.8, Math.abs(offset) * 0.7)}px)` }}
                    transition={{ type: 'spring', stiffness: 110, damping: 22 }}
                    style={{ zIndex: 20 - Math.abs(offset) }}
                    aria-label={`View look ${look.id}: ${look.name}`}
                  >
                    <div className="model-image-wrap" style={{ backgroundColor: look.accent }}>
                      <img src={look.image} alt={look.name} />
                    </div>
                    {!isActive && <span className="model-mini-label">LOOK 0{look.id}</span>}
                  </motion.button>
                )
              })}
            </div>
            <button className="stage-arrow stage-arrow-right" onClick={() => move(1)} aria-label="Next look"><ArrowRight size={18} /></button>
            <div className="stage-vertical-note">CURATED IN LAGOS <span>✳</span></div>
          </div>
          <div className="stage-bottomline"><span>FIG. 0{active.id}</span><span>THE ASO DIGITAL RUNWAY EXPERIENCE</span><span>EST. MMXXVI</span></div>
        </div>

        <div className="look-info-row">
          <div className="look-number"><span>LOOK</span><strong>0{active.id}</strong></div>
          <div className="look-title"><p>{active.designer}</p><h2>{active.name}</h2></div>
          <div className="look-stats"><span>{active.products.length} PIECES</span><strong>{money(total(active.products))}</strong><small>COMPLETE THE LOOK</small></div>
          <div className="look-actions">
            <button className="save-look" onClick={() => toggleSaved(active.id)} aria-label="Save look"><Heart size={17} fill={saved.includes(active.id) ? 'currentColor' : 'none'} />{saved.includes(active.id) ? 'SAVED' : 'SAVE LOOK'}</button>
            <button className="shop-button" onClick={() => setPanelOpen(true)}>SEE THE PIECES <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="lookbook-section">
        <div className="lookbook-head"><div><span className="section-kicker">CURATED FOR YOU</span><h3>The <em>lookbook.</em></h3></div><span className="lookbook-count">{visibleLooks.length} LOOKS <span>—</span> 2026</span></div>
        <div className="filter-bar">
          <div className="filter-list">
            {filters.map((item) => <button key={item} className={filter === item ? 'filter active-filter' : 'filter'} onClick={() => { setFilter(item); const next = item === 'EVERYONE' || item === 'ALL' || item === 'WOMEN' || item === 'MEN' ? looks[0] : looks.find((look) => look.category === item); if (next) chooseLook(next.id) }}>{item}</button>)}
          </div>
          <button className="sort-button">LATEST FIRST <ChevronDown size={13} /></button>
        </div>
        <div className="lookbook-grid">
          {visibleLooks.map((look, index) => <motion.button layout key={look.id} className={`lookbook-card ${look.id === active.id ? 'selected' : ''}`} onClick={() => { chooseLook(look.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <div className="lookbook-image" style={{ backgroundColor: look.accent }}><img src={look.image} alt={look.name} loading="lazy" /><span className="lookbook-index">0{look.id} / 08</span><span className="lookbook-open"><ArrowUpRight size={17} /></span></div>
            <div className="lookbook-meta"><span>{look.designer}</span><span>{look.products.length} PIECES</span></div>
            <div className="lookbook-name"><strong>{look.name}</strong><span>{money(total(look.products))}</span></div>
          </motion.button>)}
        </div>
      </section>

      <footer className="footer"><div className="footer-brand">ASO <i>RUNWAY</i></div><p>MADE TO BE SEEN. MADE TO BE WORN.</p><span>© 2026 ASO RUNWAY · LAGOS / EVERYWHERE</span></footer>

      <AnimatePresence>
        {panelOpen && <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPanelOpen(false)}>
          <motion.aside className="shop-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 240 }} onClick={(event) => event.stopPropagation()}>
            <div className="drawer-header"><div><span className="section-kicker">LOOK 0{active.id} / {active.designer}</span><h3>Shop the <em>look.</em></h3></div><button className="close-button" onClick={() => setPanelOpen(false)} aria-label="Close shop panel"><X /></button></div>
            <div className="drawer-look-summary"><img src={active.image} alt={active.name} /><div><strong>{active.name}</strong><span>{active.products.length} PIECES · COMPLETE LOOK</span><b>{money(total(active.products))}</b></div></div>
            <div className="drawer-product-list">{active.products.map((product) => <div className="product-row" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="product-info"><span>{product.category}</span><strong>{product.name}</strong><small>{product.detail}</small><b>{money(product.price)}</b></div>
              <button className={addedId === product.id ? 'add-button added' : 'add-button'} onClick={() => addToCart(product)}>{addedId === product.id ? <Check size={15} /> : <Plus size={15} />}{addedId === product.id ? 'ADDED' : 'ADD'}</button>
            </div>)}</div>
            <div className="drawer-footer"><div className="drawer-total"><span>COMPLETE THE LOOK</span><strong>{money(total(active.products))}</strong></div><button className="full-look-button" onClick={addFullLook}>ADD FULL LOOK <ArrowUpRight size={16} /></button><p>Complimentary delivery on orders over $250</p></div>
          </motion.aside>
        </motion.div>}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}>
          <motion.aside className="shop-drawer cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 240 }} onClick={(event) => event.stopPropagation()}>
            <div className="drawer-header"><div><span className="section-kicker">YOUR SELECTION / {cartCount} ITEMS</span><h3>Shopping <em>bag.</em></h3></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag"><X /></button></div>
            {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={34} strokeWidth={1} /><h4>Your bag is waiting.</h4><p>Find something that feels like you.</p><button onClick={() => { setCartOpen(false); setPanelOpen(true) }}>EXPLORE THE LOOKS <ArrowUpRight size={15} /></button></div> :
              <><div className="cart-items">{cart.map((item) => <div className="product-row cart-product" key={item.product.id}><img src={item.product.image} alt={item.product.name} /><div className="product-info"><span>{item.product.category}</span><strong>{item.product.name}</strong><b>{money(item.product.price)}</b><div className="quantity-control"><button onClick={() => updateQuantity(item.product.id, -1)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.product.id, 1)} aria-label="Increase quantity"><Plus size={12} /></button></div></div></div>)}</div><div className="drawer-footer"><div className="drawer-total"><span>SUBTOTAL</span><strong>{money(cartTotal)}</strong></div><button className="full-look-button" onClick={() => alert('Checkout is a demo — connect your preferred payment provider to go live.')}>PROCEED TO CHECKOUT <ArrowUpRight size={16} /></button><p>Shipping and taxes calculated at checkout.</p></div></>}
          </motion.aside>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}
