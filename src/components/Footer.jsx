import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore'

const Footer = ({ navItems = [] }) => {
	const { text } = useStore()
	return (
		<footer className="site-footer">
			<div className="footer-brand">FM</div>
			<div className="footer-column">
				<h3>{text.details}</h3>
				<p>{text.company}<br />{text.addressLine}</p>
			</div>
			<div className="footer-column">
				<h3>{text.catalog}</h3>
				<p>{text.mixed}<br />{text.mono}<br />{text.composition}</p>
			</div>
			<nav className="footer-column footer-nav" aria-label="Footer navigation">
				{navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
			</nav>
			<div className="footer-column footer-contact">
				<h3>{text.order}</h3>
				<a href="mailto:zakaz@loveflower.by">ZAKAZ@LOVEFLOWER.BY</a>
				<a href="tel:+375291136969">+375 (29) 113-69-69</a>
				<span>{text.openHours}</span>
			</div>
		</footer>
	)
}

export default Footer
