import AccountDialog from './AccountDialog'
import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useCart } from '../context/useCart'
import { useStore } from '../context/useStore'

import { productName } from '../data/productCopy'

const Header = ({ navItems }) => {
  const { items, itemCount, total, changeQuantity, removeFromCart, clearCart } = useCart()
  const { language, text, changeLanguage, currency, changeCurrency, formatPrice, user, addOrder } = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const resume = Boolean(location.state?.checkout && user && items.length)
  const savedPromo = resume && location.state?.promo === 'FLORA10'
  function startCheckout() {
    if (useStore.getState().user) setCheckoutOpen(true)
    else openLogin()
  }
  function openLogin() {
    navigate('/login', { state: { checkout: true, from: location.pathname, promo: promoDiscount ? 'FLORA10' : '' } })
  }
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(resume)
  const [checkoutOpen, setCheckoutOpen] = useState(resume)
  const [orderSent, setOrderSent] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [promoCode, setPromoCode] = useState(savedPromo ? 'FLORA10' : '')
  const [promoDiscount, setPromoDiscount] = useState(savedPromo ? 0.1 : 0)
  const [promoMessage, setPromoMessage] = useState('')
  const [authOpen, setAuthOpen] = useState(false)
  const discountedTotal = total * (1 - promoDiscount)

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'FLORA10') {
      setPromoDiscount(0.1)
      setPromoMessage('promoApplied')
    } else {
      setPromoDiscount(0)
      setPromoMessage('invalidPromo')
    }
  }

  const handleCheckout = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const success = addOrder({ items, total: discountedTotal, address: form.get('address'), phone: form.get('phone'), payment: form.get('payment'), promoCode })
    if (!success) { openLogin(); return }
    clearCart()
    setCheckoutOpen(false)
    setOrderSent(true)
  }

  return <header className="topbar-wrap">
    <div className={menuOpen ? "topbar menu-open" : "topbar"}>
      <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)} aria-label={text.home}><img src={logo} alt="Flora di Milano" className="brand-logo" /></Link>
      <button className="burger-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={ menuOpen ? text.closeMenu : text.menu } aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? '×' : '☰'}</button>
      <nav id="main-navigation" className="main-nav" aria-label={text.menu}>
        {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{text[item.label]}</NavLink>)}
      </nav>
      <div className="nav-tools">
        <div className="nav-preferences">
          <select className="language-select" value={language} onChange={(event) => changeLanguage(event.target.value)} aria-label={text.languageLabel}><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option><option value="fr">FR</option></select>
          <select className="currency-select" value={currency} onChange={(event) => changeCurrency(event.target.value)} aria-label={text.currencyLabel}><option value="UZS">UZS</option><option value="USD">USD</option><option value="RUB">RUB</option></select>
          {user && <Link className="history-link" to="/history" onClick={() => setMenuOpen(false)}>{text.history}</Link>}
          <button className="account-button" type="button" onClick={() => { setMenuOpen(false); setAuthOpen(true) }}>{user ? user.username || user.name : text.account}</button>
        </div>
        <Link className="icon-button" to="/catalog" onClick={() => setMenuOpen(false)} aria-label={text.search}>⌕</Link>
        <button className="cart-button" type="button" onClick={() => { setMenuOpen(false); setOrderSent(false); setCheckoutOpen(false); setCartOpen(true) }}>{text.cart} <span>{itemCount}</span></button>
      </div>
    </div>

    {cartOpen && <div className="cart-drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(event) => event.stopPropagation()}><div className="cart-drawer-heading"><h2>{text.cart}</h2><button type="button" onClick={() => setCartOpen(false)}>×</button></div>{orderSent ? <p className="order-success">{text.orderSaved}</p> : items.length === 0 ? <p className="cart-empty">{text.empty}</p> : <><div className="cart-items">{items.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={productName(item, language)} /><div><h3>{productName(item, language)}</h3><p>{formatPrice(item.price)}</p><div className="quantity"><button type="button" onClick={() => changeQuantity(item.id, -1)}>-</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)}>+</button></div></div><button className="remove-item" type="button" onClick={() => removeFromCart(item.id)}>×</button></div>)}</div><div className="promo-box"><div><input value={promoCode} onChange={(event) => setPromoCode(event.target.value)} placeholder={text.promoCode} /><button type="button" onClick={applyPromo}>{text.applyPromo}</button></div>{promoMessage && <p className={promoDiscount ? 'form-success' : 'form-error'}>{text[promoMessage]}</p>}</div><div className="cart-total"><span>{text.total}</span><strong>{formatPrice(discountedTotal)}</strong></div>{!checkoutOpen || !user ? <button className="primary-button cart-submit" type="button" onClick={startCheckout}>{text.checkout}</button> : <form className="checkout-form" onSubmit={handleCheckout}><p className="checkout-user">{user ? user.name : text.name}</p><input required name="phone" type="tel" placeholder={text.phone} /><input required name="address" placeholder={text.address} /><div className="payment-options"><label><input required type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /> {text.card}</label><label><input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} /> {text.cash}</label></div>{paymentMethod === 'card' && <div className="card-fields"><input required name="cardNumber" inputMode="numeric" maxLength="19" placeholder={text.cardNumber} /><div><input required name="cardExpiry" placeholder={text.cardExpiry} /><input required name="cardCvv" inputMode="numeric" maxLength="4" placeholder={text.cardCvv} /></div></div>}<button className="primary-button cart-submit" type="submit">{text.confirm}</button></form>}</>}</aside></div>}

    {authOpen && <AccountDialog onClose={() => setAuthOpen(false)} />}
  </header>
}

export default Header
