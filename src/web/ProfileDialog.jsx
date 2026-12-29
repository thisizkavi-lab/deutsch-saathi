import { useEffect, useRef, useState } from 'react'
import Glyph from './Glyph'
import { LanguageSelector, useLanguage } from './Language'
import { FloatingClockSettings } from './floating-clock/FloatingClock'
import { isArticoIOS } from './iosCourseHost'
import { PersonAvatar } from './social-fluency/components/PersonAvatar'
import { profileInitials } from './profileIdentity'
import './profile-dialog.css'

const key = 'artico.preferences.v1'
const themes = { paper: 'Paper', mist: 'Mist', sage: 'Sage', ink: 'Ink', sand: 'Sand', lilac: 'Lilac' }
const LEARNER_NAME = 'Lakshmi'
const LEARNER_AVATAR = 'lakshmi'
const defaultSettings = { name: LEARNER_NAME, avatar: LEARNER_AVATAR, handle: '', learningRole: '', theme: 'paper', reduceMotion: false, voiceGender: 'female' }

function readPreferences() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(key))
    return {
      theme: typeof saved?.theme === 'string' && Object.hasOwn(themes, saved.theme) ? saved.theme : 'paper',
      name: LEARNER_NAME,
      avatar: LEARNER_AVATAR,
      handle: '',
      learningRole: '',
      reduceMotion: saved?.reduceMotion === true,
      voiceGender: 'female',
    }
  } catch {
    return defaultSettings
  }
}

export function usePreferences() {
  const [values, setValues] = useState(readPreferences)
  const [persistent, setPersistent] = useState(true)
  useEffect(() => {
    const sync = event => {
      if (event.type === 'artico:preferences-change' && event.detail?.persistent === false) {
        const { persistent, ...patch } = event.detail
        setValues(prev => ({ ...prev, ...patch }))
        setPersistent(false)
      } else if (event.type === 'artico:preferences-change' || event.key === key || event.key === null) {
        setValues(readPreferences())
        setPersistent(true)
      }
    }
    window.addEventListener('storage', sync)
    window.addEventListener('artico:preferences-change', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('artico:preferences-change', sync)
    }
  }, [])
  function change(patch) {
    const next = { ...values, ...patch }
    setValues(next)
    let saved = false
    try {
      window.localStorage.setItem(key, JSON.stringify(next))
      saved = true
    } catch { /* Keep settings in memory for this visit. */ }
    setPersistent(saved)
    window.dispatchEvent(new CustomEvent('artico:preferences-change', { detail: { ...next, persistent: saved } }))
  }
  const initials = profileInitials(values.name)
  return { ...values, change, persistent, initials }
}

export function ProfilePortrait({ avatar, initials, size = 54 }) {
  return (
    <span className="ap-portrait" style={{ '--ap-avatar-size': size + 'px' }} aria-hidden="true">
      {avatar ? <PersonAvatar avatar={avatar} size={size} /> : initials || (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="3.3" /><path d="M5 19v-1a7 7 0 0 1 14 0v1" />
        </svg>
      )}
    </span>
  )
}

function Profile({ preferences }) {
  const { t, activeLanguage } = useLanguage()
  const displayName = activeLanguage === 'ne' ? 'लक्ष्मी' : LEARNER_NAME
  const subtitle = activeLanguage === 'ne' ? 'जर्मन · A1 → C2' : 'German · A1 → C2'

  return (
    <section className="ap-account" aria-label={t('Your profile')}>
      <div className="ap-name">
        <ProfilePortrait avatar={LEARNER_AVATAR} initials={preferences.initials} />
        <div className="ap-name-copy">
          <h2>{displayName}</h2>
          <p>{subtitle}</p>
        </div>
      </div>
    </section>
  )
}

function Preferences({ theme, reduceMotion, change }) {
  const { t } = useLanguage()
  return (
    <>
      <LanguageSelector profile />
      <fieldset className="ap-themes">
        <legend>{t('Theme')}</legend>
        <div>
          {Object.entries(themes).map(([id, title]) => (
            <label key={id} data-swatch={id}>
              <input type="radio" name="theme" checked={theme === id} onChange={() => change({ theme: id })} />
              <span className="ap-sample" aria-hidden="true"><i /><i /><i /></span>
              <span>{t(title)}</span>
              {theme === id && <Glyph name="check" size={16} />}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="ap-motion" type="button" role="switch" aria-checked={reduceMotion}
        onClick={() => change({ reduceMotion: !reduceMotion })}>
        {t('Reduce motion')}<span aria-hidden="true" />
      </button>
    </>
  )
}

function AccountPanel({ preferences, onClose, storageAvailable, orientationAnswers }) {
  const { t } = useLanguage()
  return (
    <div className="ap-panel">
      <header>
        <h1>{t('Account')}</h1>
        {onClose && <button type="button" className="ap-close" onClick={onClose} aria-label={t('Close')}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="m5 5 10 10M5 15 15 5" />
          </svg>
        </button>}
      </header>
      <Profile preferences={preferences} />
      {storageAvailable === false && <small role="status">{t('Storage is unavailable. Progress may be lost when you close this tab.')}</small>}
      <Preferences {...preferences} />
      {!isArticoIOS && <FloatingClockSettings />}
      {!preferences.persistent && <small role="status">{t('Settings are saved for this visit only.')}</small>}
    </div>
  )
}

export function Account(props) {
  return <div className="ap-settings ap-page"><AccountPanel {...props} /></div>
}

export default function ProfileDialog({ onClose, ...props }) {
  const { t } = useLanguage()
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element.showModal()
    return () => {
      element.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog className="ap-settings" ref={dialog} aria-label={t('Account')}
      onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose() }}>
      <AccountPanel onClose={onClose} {...props} />
    </dialog>
  )
}
