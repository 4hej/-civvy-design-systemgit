import React from 'react'
import Icon from '../icons/Icon'

const TABS = [
  { id: 'feed', icon: 'home', label: 'Home' },
  { id: 'explore', icon: 'search', label: 'Explore' },
  { id: 'compose', icon: 'plusSquare', label: 'Post' },
  { id: 'alerts', icon: 'bell', label: 'Alerts' },
  { id: 'community', icon: 'star', label: 'Community' },
]

export default function TabBar({ active, onChange }) {
  return (
    <div style={{
      position: 'sticky', bottom: 0, zIndex: 30,
      height: 64, paddingBottom: 10, paddingLeft: 12, paddingRight: 12,
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      background: 'var(--glass-bg)', backdropFilter: 'var(--blur-md)',
      WebkitBackdropFilter: 'var(--blur-md)', borderTop: '1px solid var(--glass-border)',
    }}>
      {TABS.map((t) => {
        const on = active === t.id
        return (
          <button key={t.id} aria-label={t.id} onClick={() => onChange(t.id)} style={{
            appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
            flex: 1, maxWidth: 76, height: 48, display: 'inline-flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 3, padding: 0,
          }}>
            <Icon name={t.icon} size={23} stroke={on ? 2.1 : 1.75}
              fill={on && t.icon === 'star' ? 'var(--brand)' : 'none'}
              color={on ? 'var(--brand)' : 'var(--text-subtle)'} />
            <span style={{
              font: 'var(--type-label)', fontSize: 'var(--text-2xs)',
              color: on ? 'var(--brand)' : 'var(--text-subtle)',
            }}>{t.label}</span>
          </button>
        )
      })}
    </div>
  )
}
