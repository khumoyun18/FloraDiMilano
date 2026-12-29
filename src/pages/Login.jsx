import { useLocation, useNavigate } from 'react-router-dom'
import AccountDialog from '../components/AccountDialog'
import { useStore } from '../context/useStore'

export default function Login() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const origin = ['/', '/about', '/contact', '/catalog', '/delivery', '/faq', '/history'].includes(state?.from) ? state.from : '/'
  function finish() {
    const resume = state?.checkout && useStore.getState().user
    navigate(origin, { replace: true, state: resume ? { checkout: true, promo: state.promo } : null })
  }
  return <main className="login-page"><AccountDialog page onClose={finish} /></main>
}
