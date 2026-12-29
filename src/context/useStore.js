import { accountActions, storedUser } from './accountActions'
import { create } from 'zustand'
import { translations } from '../data/translations'

const readJson = (key, fallback) => {
	try {
		return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))
	} catch {
		return fallback
	}
}

const savedLanguage = localStorage.getItem('flora-language')
const initialLanguage = Object.hasOwn(translations, savedLanguage) ? savedLanguage : 'ru'
document.documentElement.lang = initialLanguage

export const useStore = create((set, get) => ({
	language: initialLanguage,
	text: translations[initialLanguage],
	currency: localStorage.getItem('flora-currency') || 'UZS',
	user: storedUser(),
	orders: readJson('flora-orders', []),
	changeLanguage: (language) => {
		if (!Object.hasOwn(translations, language)) return
		document.documentElement.lang = language
		localStorage.setItem('flora-language', language)
		set({ language, text: translations[language] })
	},
	changeCurrency: (currency) => {
		localStorage.setItem('flora-currency', currency)
		set({ currency })
	},
	formatPrice: (price) => {
		const currency = get().currency
		const rates = { UZS: 12500, USD: 1, RUB: 80 }
		const language = get().language
		const value = price * rates[currency]
		return new Intl.NumberFormat(language, {
			style: 'currency', currency, minimumFractionDigits: 0,
			maximumFractionDigits: currency === 'UZS' ? 0 : 2,
		}).format(value)
	},
	...accountActions(set, get),
	addOrder: (order) => {
		const { orders, user } = get()
		const session = storedUser()
		if (!user?.email || session?.email !== user.email) {
			set({ user: session })
			return false
		}
		const nextOrders = [{ ...order, userEmail: user?.email, id: Date.now(), date: new Date().toLocaleDateString() }, ...orders]
		localStorage.setItem('flora-orders', JSON.stringify(nextOrders))
		set({ orders: nextOrders })
		return true
	},
}))
