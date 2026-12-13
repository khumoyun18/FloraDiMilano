import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useCart } from '../context/useCart'
import { useStore } from '../context/useStore'

const defaultNavItems = [
  { label: 'Главная', to: '/' },
  { label: 'Каталог', to: '/catalog' },
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
]

const Header = ({ navItems = defaultNavItems }) => {
  const { items, itemCount, total, changeQuantity, removeFromCart, clearCart } = useCart()
  const { language, text, changeLanguage, currency, changeCurrency, formatPrice, user, register, login, logout, resetPassword, updateProfile, addOrder } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderSent, setOrderSent] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [promoCode, setPromoCode] = useState('')
  const [promoDiscount, setPromoDiscount] = useState(0)
  const [promoMessage, setPromoMessage] = useState('')
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('register')
  const [resetMode, setResetMode] = useState(false)
  const [profileEditing, setProfileEditing] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authSuccess, setAuthSuccess] = useState('')
  const profileLabels = { ru: { profile: 'Профиль', username: 'Имя пользователя', phone: 'Телефон' }, uz: { profile: 'Profil', username: 'Foydalanuvchi nomi', phone: 'Telefon' }, en: { profile: 'Profile', username: 'Username', phone: 'Phone' } }[language]
  const labels = { Главная: text.home, Каталог: text.catalog, 'Доставка и оплата': text.delivery, 'О нас': text.about, Контакты: text.contact, FAQ: text.faq }
  const menuLabels = { uz: { open: 'Menyu', close: 'Menyuni yopish' }, ru: { open: 'Меню', close: 'Закрыть меню' }, en: { open: 'Menu', close: 'Close menu' } }[language]
  const discountedTotal = total * (1 - promoDiscount)

  const handleAuth = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const result = resetMode ? resetPassword(form.get('email'), form.get('password')) : authMode === 'register' ? register({ name: form.get('name'), username: form.get('username'), phone: form.get('phone'), email: form.get('email'), password: form.get('password') }) : login(form.get('email'), form.get('password'))
    if (result.error) { setAuthError(resetMode || authMode === 'login' ? text.wrongLogin : text.duplicate); setAuthSuccess(''); return }
    setAuthError('')
    if (resetMode) { setAuthSuccess(text.passwordUpdated); setResetMode(false); setAuthMode('login'); return }
    setAuthOpen(false)
  }

  const handleProfileUpdate = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    updateProfile({ name: form.get('name'), username: form.get('username'), phone: form.get('phone') })
    setProfileEditing(false)
  }

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'FLORA10') {
      setPromoDiscount(0.1)
      setPromoMessage(text.promoApplied)
    } else {
      setPromoDiscount(0)
      setPromoMessage(text.invalidPromo)
    }
  }

  const handleCheckout = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    addOrder({ items, total: discountedTotal, address: form.get('address'), phone: form.get('phone'), payment: form.get('payment'), cardNumber: form.get('cardNumber') || '', promoCode })
    clearCart()
    setCheckoutOpen(false)
    setOrderSent(true)
  }

  return <header className="topbar-wrap">
    <div className={menuOpen ? "topbar menu-open" : "topbar"}>
      <Link to="/" className="brand-mark" onClick={() => setMenuOpen(false)} aria-label={text.home}><img src={logo} alt="FM logo" className="brand-logo" /></Link>
      <button className="burger-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={ menuOpen ? menuLabels.close : menuLabels.open } aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? '×' : '☰'}</button>
      <nav id="main-navigation" className="main-nav" aria-label={menuLabels.open}>
        {navItems.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{labels[item.label] || item.label}</NavLink>)}
      </nav>
      <div className="nav-tools">
        <div className="nav-preferences">
          <select className="language-select" value={language} onChange={(event) => changeLanguage(event.target.value)} aria-label="Language"><option value="uz">UZ</option><option value="ru">RU</option><option value="en">EN</option></select>
          <select className="currency-select" value={currency} onChange={(event) => changeCurrency(event.target.value)} aria-label="Currency"><option value="UZS">UZS</option><option value="USD">USD</option><option value="RUB">RUB</option></select>
          {user && <Link className="history-link" to="/history" onClick={() => setMenuOpen(false)}>{text.history}</Link>}
          <button className="account-button" type="button" onClick={() => { setMenuOpen(false); setAuthError(''); setAuthSuccess(''); setAuthOpen(true) }}>{user ? user.username || user.name : text.account}</button>
        </div>
        <Link className="icon-button" to="/catalog" onClick={() => setMenuOpen(false)} aria-label={text.search}>⌕</Link>
        <a className="phone-link" href="tel:+375291136969">+375 (29) 113-69-69</a>
        <button className="cart-button" type="button" onClick={() => { setMenuOpen(false); setOrderSent(false); setCheckoutOpen(false); setCartOpen(true) }}>{text.cart} <span>{itemCount}</span></button>
      </div>
    </div>

    {cartOpen && <div className="cart-drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(event) => event.stopPropagation()}><div className="cart-drawer-heading"><h2>{text.cart}</h2><button type="button" onClick={() => setCartOpen(false)}>×</button></div>{orderSent ? <p className="order-success">{text.orderSaved}</p> : items.length === 0 ? <p className="cart-empty">{text.empty}</p> : <><div className="cart-items">{items.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div><h3>{item.name}</h3><p>{formatPrice(item.price)}</p><div className="quantity"><button type="button" onClick={() => changeQuantity(item.id, -1)}>-</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.id, 1)}>+</button></div></div><button className="remove-item" type="button" onClick={() => removeFromCart(item.id)}>×</button></div>)}</div><div className="promo-box"><div><input value={promoCode} onChange={(event) => setPromoCode(event.target.value)} placeholder={text.promoCode} /><button type="button" onClick={applyPromo}>{text.applyPromo}</button></div>{promoMessage && <p className={promoDiscount ? 'form-success' : 'form-error'}>{promoMessage}</p>}</div><div className="cart-total"><span>{text.total}</span><strong>{formatPrice(discountedTotal)}</strong></div>{!checkoutOpen ? <button className="primary-button cart-submit" type="button" onClick={() => setCheckoutOpen(true)}>{text.checkout}</button> : <form className="checkout-form" onSubmit={handleCheckout}><p className="checkout-user">{user ? user.name : text.name}</p><input required name="phone" type="tel" placeholder={text.phone} /><input required name="address" placeholder={text.address} /><div className="payment-options"><label><input required type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /> {text.card}</label><label><input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} /> {text.cash}</label></div>{paymentMethod === 'card' && <div className="card-fields"><input required name="cardNumber" inputMode="numeric" maxLength="19" placeholder={text.cardNumber} /><div><input required name="cardExpiry" placeholder={text.cardExpiry} /><input required name="cardCvv" inputMode="numeric" maxLength="4" placeholder={text.cardCvv} /></div></div>}<button className="primary-button cart-submit" type="submit">{text.confirm}</button></form>}</>}</aside></div>}

    {authOpen && <div className="auth-backdrop" onClick={() => setAuthOpen(false)}><section className="auth-modal" onClick={(event) => event.stopPropagation()}>{user ? profileEditing ? <form onSubmit={handleProfileUpdate}><div className="cart-drawer-heading"><h2>{text.editProfile}</h2><button type="button" onClick={() => setProfileEditing(false)}>×</button></div><input required name="name" defaultValue={user.name} placeholder={text.name} /><input required name="username" defaultValue={user.username || ''} placeholder={profileLabels.username} /><input required name="phone" defaultValue={user.phone || ''} placeholder={profileLabels.phone} /><button className="primary-button cart-submit" type="submit">{text.saveProfile}</button></form> : <><div className="cart-drawer-heading"><h2>{profileLabels.profile}</h2><button type="button" onClick={() => setAuthOpen(false)}>×</button></div><div className="profile-card"><strong>{user.username || user.name}</strong><span>{profileLabels.username}: {user.username || '-'}</span><span>{text.email}: {user.email}</span><span>{profileLabels.phone}: {user.phone || '-'}</span></div><button className="auth-switch" type="button" onClick={() => setProfileEditing(true)}>{text.editProfile}</button><button className="primary-button cart-submit" type="button" onClick={() => { logout(); setAuthMode('login'); setAuthOpen(true) }}>{text.logout}</button></> : <form onSubmit={handleAuth}><div className="cart-drawer-heading"><h2>{resetMode ? text.forgotPassword : authMode === 'register' ? text.register : text.login}</h2><button type="button" onClick={() => setAuthOpen(false)}>×</button></div>{resetMode && <p className="reset-hint">{text.resetHint}</p>}{authSuccess && <p className="form-success">{authSuccess}</p>}{authMode === 'register' && !resetMode && <><input required name="name" placeholder={text.name} /><input required name="username" placeholder={profileLabels.username} /><input required name="phone" type="tel" placeholder={profileLabels.phone} /></>}<input required name="email" type="email" placeholder={text.email} /><input required name="password" type="password" placeholder={resetMode ? text.resetPassword : text.password} />{authError && <p className="form-error">{authError}</p>}<button className="primary-button cart-submit" type="submit">{resetMode ? text.resetPasswordButton : authMode === 'register' ? text.register : text.login}</button>{!resetMode && authMode === 'login' && <button className="auth-switch" type="button" onClick={() => { setAuthError(''); setAuthSuccess(''); setResetMode(true) }}>{text.forgotPassword}</button>}<button className="auth-switch" type="button" onClick={() => { setAuthError(''); setAuthSuccess(''); setResetMode(false); setAuthMode(authMode === 'register' ? 'login' : 'register') }}>{authMode === 'register' ? text.login : text.register}</button></form>}</section></div>}
  </header>
}

export default Header
