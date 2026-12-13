import logo from '../assets/logo.png'
import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore'

const Footer = ({ navItems = [] }) => {
	const { text } = useStore()
	return (
		<footer className="site-footer">
			<Link className="footer-brand" to="/" aria-label={text.home}><img src={logo} alt="Flora di Milano" /></Link>
			<div className="footer-column">
				<h3>{text.catalog}</h3>
				<p>{text.mixed}<br />{text.mono}<br />{text.composition}</p>
			</div>
			<nav className="footer-column footer-nav" aria-label={text.footerNav}>
				{navItems.map((item) => <Link key={item.to} to={item.to}>{text[item.label]}</Link>)}
			</nav>
			<div className="footer-column footer-contact">
				<h3>{text.hours}</h3>
				<span>{text.openHours}</span>
			</div>
		</footer>
	)
}

export default Footer
