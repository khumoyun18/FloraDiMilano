import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'

const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Каталог', to: '/catalog' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
]

const Navbar = () => {
  return (
    <header className="topbar">
      <Link to="/" className="brand-mark" aria-label="Главная">
        <img src={logo} alt="FM logo" className="brand-logo" />
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-tools">
        <button className="icon-button" type="button" aria-label="Search">
          ⌕
        </button>
        <a className="phone-link" href="tel:+375291136969">
          +375 (29) 113-69-69
        </a>
      </div>
    </header>
  )
}

export default Navbar