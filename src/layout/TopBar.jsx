import React from 'react'
import Icon from '../icons/Icon'

export default function TopBar({ onProfile, unread = 3 }) {
  const iconBtn = {
    appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
    width: 40, height: 40, display: 'inline-flex', alignItems: 'center',
    justifyContent: 'center', padding: 0,
  }
  const dot = {
    position: 'absolute', top: -1, right: -1, width: 9, height: 9, borderRadius: '50%',
    background: 'var(--brand)', border: '2px solid var(--surface-page)',
  }
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 30,
      paddingTop: 56, background: 'var(--glass-bg)',
      backdropFilter: 'var(--blur-md)', WebkitBackdropFilter: 'var(--blur-md)',
      borderBottom: '1px solid var(--glass-border)',
    }}>
      <div style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
        <span className="civvy-gradient-text" style={{ font: 'var(--weight-extra) 27px/1 var(--font-display)', letterSpacing: '-0.02em' }}>
          Civvy
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button aria-label="Messages" style={iconBtn}>
            <span style={{ position: 'relative', display: 'inline-flex' }}>
              <Icon name="comment" size={22} color="var(--text-strong)" />
              {unread > 0 && <span style={dot} />}
            </span>
          </button>
          <button aria-label="Profile" onClick={onProfile} style={iconBtn}>
            <Icon name="user" size={22} color="var(--text-strong)" />
          </button>
        </div>
      </div>
    </div>
  )
}
