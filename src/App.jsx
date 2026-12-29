import Login from './pages/Login'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import About from './pages/About'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import Delivery from './pages/Delivery'
import History from './pages/History'

const navItems = [
  { label: 'home', to: '/' },
  { label: 'catalog', to: '/catalog' },
  { label: 'delivery', to: '/delivery' },
  { label: 'about', to: '/about' },
  { label: 'contact', to: '/contact' },
  { label: 'faq', to: '/faq' },
]

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Home navItems={navItems} />} />
      <Route path="/catalog" element={<Catalog navItems={navItems} />} />
      <Route path="/delivery" element={<Delivery navItems={navItems} />} />
      <Route path="/about" element={<About navItems={navItems} />} />
      <Route path="/contact" element={<Contact navItems={navItems} />} />
      <Route path="/faq" element={<Faq navItems={navItems} />} />
      <Route path="/history" element={<History navItems={navItems} />} />
      <Route path="*" element={<Home navItems={navItems} />} />
    </Routes>
  )
}

export default App