import ProductLoading from '../components/ProductLoading'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useCart } from '../context/useCart'
import { useState } from 'react'
import { useStore } from '../context/useStore'
import { useProducts } from '../hooks/useProducts'
import fallbackImage from '../assets/flower.png'

const Catalog = ({ navItems }) => {
  const { addToCart } = useCart()
  const { language, text, formatPrice } = useStore()
  const products = useProducts(language)
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const categories = ['all', 'mono', 'mixed', 'composition', 'gifts']
  const filteredProducts = products?.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'all' || product.categoryKey === category
    return matchesSearch && matchesCategory
  })

  return (
    <main className="page-shell catalog-shell">
      <Header navItems={navItems} />
      <section className="catalog-page content-section">
        <h1>{text.catalogTitle}</h1>
        <p className="catalog-lead">{text.catalogLead}</p>
        <div className="catalog-toolbar"><div className="catalog-filters">{categories.map((item) => { const labels = { all: text.all, mono: text.mono, mixed: text.mixed, composition: text.composition, gifts: text.gifts }; return <button className={category === item ? 'filter-active' : ''} key={item} type="button" onClick={() => setCategory(item)}>{labels[item]}</button> })}</div><input className="catalog-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={text.search} aria-label={text.search} /></div>
        <div className="catalog-grid">{filteredProducts == null ? <ProductLoading /> : filteredProducts.length > 0 ? filteredProducts.map((product) => <article className="product-card" key={product.id}><div className="product-image-wrap"><img src={product.image} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }} alt={product.name} />{product.badge && <span className="product-badge">{text[product.badge] || product.badge}</span>}</div><h3>{product.name}</h3><p className="product-description">{product.description}</p><p className="product-rating">★ {product.rating}</p><p>{formatPrice(product.price)}</p><button className="outline-button" type="button" onClick={() => addToCart(product)}>{text.add}</button></article>) : <p className="catalog-empty">{text.notFound}</p>}</div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Catalog
