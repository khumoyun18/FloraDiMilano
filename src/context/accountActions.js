const toHex = bytes => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('')
const encode = value => new TextEncoder().encode(value)

async function passwordDigest(password, salt) {
  const key = await crypto.subtle.importKey('raw', encode(password), 'PBKDF2', false, ['deriveBits'])
  return toHex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encode(salt), iterations: 600000 }, key, 256))
}

async function credentials(password) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  return { salt, digest: await passwordDigest(password, salt) }
}

const codeDigest = async code => toHex(await crypto.subtle.digest('SHA-256', encode(code.toLowerCase().replace(/[\s-]/g, ''))))
const accounts = () => JSON.parse(localStorage.getItem('flora-accounts') || '[]')
const byEmail = email => item => item.email.trim().toLowerCase() === email.trim().toLowerCase()

function profile({ id, name, email, username, phone }) {
  return { id, name, email, username, phone }
}

export function storedUser() {
  try {
    const saved = JSON.parse(localStorage.getItem('flora-user'))
    if (!saved) return null
    const user = profile(saved)
    localStorage.setItem('flora-user', JSON.stringify(user))
    return user
  } catch {
    return null
  }
}

function saveAccount(account) {
  const all = accounts()
  const index = all.findIndex(byEmail(account.email))
  if (index < 0) all.push(account)
  else all[index] = account
  localStorage.setItem('flora-accounts', JSON.stringify(all))
}

export function accountActions(set, get) {
  function signIn(account) {
    const user = profile(account)
    localStorage.setItem('flora-user', JSON.stringify(user))
    set({ user })
  }

  async function newCredentials(password) {
    const code = toHex(crypto.getRandomValues(new Uint8Array(12))).match(/.{4}/g).join('-')
    return { code, fields: { ...await credentials(password), recoveryDigest: await codeDigest(code) } }
  }

  return {
    async register({ name, email, password }) {
      if (accounts().some(byEmail(email))) return { error: 'duplicate' }
      const { code, fields } = await newCredentials(password)
      if (accounts().some(byEmail(email))) return { error: 'duplicate' }
      const account = { id: Date.now(), name, email, ...fields }
      saveAccount(account)
      signIn(account)
      return { code }
    },
    async login(email, password) {
      const account = accounts().find(byEmail(email))
      if (!account) return { error: 'wrongLogin' }
      if (!account.digest && typeof account.password === 'string' && account.password === password) {
        const { code, fields } = await newCredentials(password)
        const migrated = { ...profile(account), ...fields }
        saveAccount(migrated)
        signIn(migrated)
        return { code }
      }
      if (!account.digest || await passwordDigest(password, account.salt) !== account.digest) return { error: 'wrongLogin' }
      signIn(account)
      return {}
    },
    async resetPassword(email, code, password) {
      const account = accounts().find(byEmail(email))
      if (!account?.recoveryDigest || await codeDigest(code) !== account.recoveryDigest) return { error: 'recoveryError' }
      saveAccount({ ...account, ...await credentials(password) })
      return {}
    },
    updateProfile(updates) {
      const account = accounts().find(byEmail(get().user.email))
      if (!account) throw Error('Account unavailable')
      const updated = { ...account, ...updates }
      saveAccount(updated)
      signIn(updated)
    },
    logout() {
      localStorage.removeItem('flora-user')
      set({ user: null })
    },
  }
}
