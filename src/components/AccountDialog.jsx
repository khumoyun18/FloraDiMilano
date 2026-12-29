import { useEffect, useRef, useState } from 'react'
import { useStore } from '../context/useStore'
import './AccountDialog.css'

function Field({ label, ...props }) {
  return <label className="account-field"><span>{label}</span><input {...props} /></label>
}

export default function AccountDialog({ onClose, page = false }) {
  const dialog = useRef(null)
  const { text, user, login, register, logout, resetPassword, updateProfile } = useStore()
  const [mode, setMode] = useState('login')
  const [visible, setVisible] = useState(false)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [code, setCode] = useState('')
  const profile = Boolean(user)
  const editing = profile && mode === 'edit'
  const signingUp = mode === 'register'
  const resetting = mode === 'reset'
  const title = code ? text.recovery : editing ? text.editProfile : profile ? text.account : resetting ? text.forgotPassword : signingUp ? text.register : text.login

  useEffect(() => {
    if (page) return
    const panel = dialog.current
    const opener = document.activeElement
    panel.showModal()
    return () => {
      panel.close()
      const target = opener?.getClientRects().length ? opener : document.querySelector('.burger-button')
      target?.focus()
    }
  }, [page])

  function switchMode(next) {
    setMode(next)
    setVisible(false)
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const data = Object.fromEntries(new FormData(event.currentTarget))
    setPending(true)
    setMessage('')
    try {
      if (editing) {
        updateProfile({ name: data.name.trim(), username: data.username.trim(), phone: data.phone.trim() })
        switchMode('profile')
        return
      }
      const email = data.email.trim()
      const result = resetting ? await resetPassword(email, data.code.trim(), data.password)
        : signingUp ? await register({ name: data.name.trim(), email, password: data.password })
          : await login(email, data.password)
      if (result.error) setMessage(result.error)
      else if (result.code) setCode(result.code)
      else if (resetting) { switchMode('login'); setMessage('passwordUpdated') }
      else onClose()
    } catch {
      setMessage('saveError')
    } finally {
      setPending(false)
    }
  }

  const Panel = page ? 'section' : 'dialog'
  return <Panel ref={dialog} className="account-panel" aria-labelledby="account-title"
    onCancel={event => { event.preventDefault(); if (!pending) onClose() }}
    onClick={event => { if (!page && !pending && event.target === dialog.current) {
      const { left, right, top, bottom } = dialog.current.getBoundingClientRect()
      if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose()
    } }}>
    <header className="account-heading">
      <h2 id="account-title">{title}</h2>
      <button className="account-close" disabled={pending} type="button" onClick={onClose} aria-label={text.close}>×</button>
    </header>
    {code ? <div className="account-body">
      <p>{text.saveCode}</p><output className="recovery-code">{code}</output>
      <button className="account-submit" onClick={onClose}>{text.done}</button>
    </div> : profile && !editing ? <div className="account-body">
      <strong className="account-name">{user.username || user.name}</strong><p>{user.email}</p>
      {user.phone && <p>{user.phone}</p>}
      <button className="account-submit" onClick={() => switchMode('edit')}>{text.editProfile}</button>
      <button className="account-secondary" onClick={() => { logout(); switchMode('login') }}>{text.logout}</button>
    </div> : <>
      {!profile && <p className="account-note">{text.demo}</p>}
      {!profile && !resetting && <div className="account-modes">
        {['login', 'register'].map(key => <button type="button" key={key} disabled={pending} aria-pressed={mode === key}
          onClick={() => switchMode(key)}>{text[key]}</button>)}
      </div>}
      <form key={mode} className="account-body" onSubmit={submit} aria-busy={pending}>
        {(signingUp || editing) && <Field label={text.name} name="name" autoComplete="name" required pattern=".*\S.*" defaultValue={user?.name} />}
        {editing ? <>
          <Field label={text.username} name="username" autoComplete="username" defaultValue={user.username || ''} />
          <Field label={text.phone} name="phone" type="tel" autoComplete="tel" defaultValue={user.phone || ''} />
        </> : <>
          <Field label={text.email} name="email" type="email" autoComplete="username" required />
          {resetting && <Field label={text.recovery} name="code" required autoComplete="off" />}
          <label className="account-field" htmlFor="account-password">{resetting ? text.resetPassword : text.password}</label>
          <div className="account-password">
            <input id="account-password" name="password" type={visible ? 'text' : 'password'} required
              autoComplete={signingUp || resetting ? 'new-password' : 'current-password'}
              minLength={signingUp || resetting ? 8 : undefined} aria-describedby={signingUp || resetting ? 'password-hint' : undefined} />
            <button type="button" aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? text.hidePassword : text.showPassword}</button>
          </div>
          {(signingUp || resetting) && <small id="password-hint">{text.passwordHint}</small>}
        </>}
        {message && <p className={message === 'passwordUpdated' ? 'form-success' : 'form-error'} role="status">{text[message]}</p>}
        <button className="account-submit" type="submit" disabled={pending}>{editing ? text.saveProfile : resetting ? text.resetPasswordButton : signingUp ? text.register : text.login}</button>
        {!profile && !signingUp && <button className="account-secondary" type="button" disabled={pending}
          onClick={() => switchMode(resetting ? 'login' : 'reset')}>{resetting ? text.login : text.forgotPassword}</button>}
      </form>
    </>}
  </Panel>
}
