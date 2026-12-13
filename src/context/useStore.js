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
	user: readJson('flora-user', null),
	accounts: readJson('flora-accounts', []),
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
	register: (account) => {
		const accounts = get().accounts
		if (accounts.some((item) => item.email.toLowerCase() === account.email.toLowerCase())) return { error: 'duplicate' }
		const nextUser = { ...account, id: Date.now() }
		const nextAccounts = [...accounts, nextUser]
		localStorage.setItem('flora-accounts', JSON.stringify(nextAccounts))
		localStorage.setItem('flora-user', JSON.stringify(nextUser))
		set({ accounts: nextAccounts, user: nextUser })
		return { success: true }
	},
	updateProfile: (updates) => {
		const currentUser = get().user
		if (!currentUser) return { error: 'wrong' }
		const updatedUser = { ...currentUser, ...updates }
		const nextAccounts = get().accounts.map((item) => item.email === currentUser.email ? updatedUser : item)
		localStorage.setItem('flora-accounts', JSON.stringify(nextAccounts))
		localStorage.setItem('flora-user', JSON.stringify(updatedUser))
		set({ accounts: nextAccounts, user: updatedUser })
		return { success: true }
	},
	login: (email, password) => {
		const account = get().accounts.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password)
		if (!account) return { error: 'wrong' }
		localStorage.setItem('flora-user', JSON.stringify(account))
		set({ user: account })
		return { success: true }
	},
	resetPassword: (email, password) => {
		const accounts = get().accounts
		const accountIndex = accounts.findIndex((item) => item.email.toLowerCase() === email.toLowerCase())
		if (accountIndex === -1) return { error: 'wrong' }
		const updatedAccount = { ...accounts[accountIndex], password }
		const nextAccounts = accounts.map((item, index) => index === accountIndex ? updatedAccount : item)
		localStorage.setItem('flora-accounts', JSON.stringify(nextAccounts))
		set({ accounts: nextAccounts })
		return { success: true }
	},
	logout: () => {
		localStorage.removeItem('flora-user')
		set({ user: null })
	},
	addOrder: (order) => {
		const { orders, user } = get()
		const nextOrders = [{ ...order, userEmail: user?.email, id: Date.now(), date: new Date().toLocaleDateString() }, ...orders]
		localStorage.setItem('flora-orders', JSON.stringify(nextOrders))
		set({ orders: nextOrders })
	},
}))
