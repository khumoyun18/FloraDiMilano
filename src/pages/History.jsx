import { productName } from '../data/productCopy'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const History = ({ navItems }) => {
  const { orders, user, language, text, formatPrice } = useStore()
  const visibleOrders = user ? orders.filter((order) => order.userEmail === user.email) : []
  return <main className="page-shell"><Header navItems={navItems} /><section className="history-page content-section"><h1>{text.historyTitle}</h1>{!user ? <p className="catalog-empty">{text.loginHistory}</p> : visibleOrders.length === 0 ? <p className="catalog-empty">{text.noOrders}</p> : <div className="history-list">{visibleOrders.map((order) => <article key={order.id}><div><strong>{text.orderLabel} #{order.id}</strong><p>{Number.isFinite(order.id) ? new Date(order.id).toLocaleDateString(language) : order.date} · {order.address}</p>{(order.payment === 'cash' || order.payment === 'card') && <p>{text.payment}: {text[order.payment]}</p>}<div className="history-products">{order.items.map((item) => <img key={item.id} src={item.image} alt={productName(item, language)} />)}</div></div><b>{formatPrice(order.total)}</b></article>)}</div>}</section><Footer navItems={navItems} /></main>
}

export default History