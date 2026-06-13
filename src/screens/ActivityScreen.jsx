import React from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import { users, notifications } from '../data/index'

const TYPE_STYLE = {
  like:       { color: 'var(--brand)',       bg: 'var(--brand-soft)' },
  comment:    { color: 'var(--slate-600)',   bg: 'var(--slate-50)' },
  follow:     { color: 'var(--brand)',       bg: 'var(--brand-soft)' },
  ambassador: { color: 'var(--slate-600)',   bg: 'var(--slate-50)' },
  campaign:   { color: 'var(--amber-700)',   bg: 'var(--amber-100)' },
}

function NotifRow({ n }) {
  const u = users[n.user]
  const t = TYPE_STYLE[n.type]
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
      background: n.isNew ? 'var(--surface-card)' : 'transparent',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div style={{ position: 'relative', flex: 'none' }}>
        <Avatar name={u.name} size="md" verified={u.verified} />
        <span style={{
          position: 'absolute', right: -4, bottom: -4, width: 20, height: 20, borderRadius: '50%',
          background: t.bg, color: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '2px solid var(--surface-card)',
        }}>
          <Icon name={n.icon} size={11} color="currentColor" stroke={2.4} />
        </span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ font: 'var(--type-body-sm)', color: 'var(--text-body)', lineHeight: 'var(--leading-snug)' }}>
          <strong style={{ fontWeight: 'var(--weight-semibold)', color: 'var(--text-strong)' }}>{u.handle}</strong>
          {' '}{n.text.replace(u.handle + ' ', '').replace(u.name + ' ', '')}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
          <span style={{ font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)' }}>{n.time}</span>
          {n.isAmbassador && <Badge variant="outline">Ambassador</Badge>}
        </div>
      </div>
      {n.isNew && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand)', flex: 'none' }} />}
    </div>
  )
}

export default function ActivityScreen({ topInset }) {
  const fresh = notifications.filter((n) => n.isNew)
  const earlier = notifications.filter((n) => !n.isNew)
  return (
    <div style={{ paddingTop: topInset, paddingBottom: 20 }}>
      <div style={{ padding: '14px 14px 0' }}>
        <h1 style={{ font: 'var(--weight-bold) 24px/1 var(--font-display)', letterSpacing: 'var(--tracking-tight)' }}>Activity</h1>
      </div>

      <div className="civvy-eyebrow" style={{ padding: '16px 14px 8px' }}>New</div>
      {fresh.map((n) => <NotifRow key={n.id} n={n} />)}

      <div className="civvy-eyebrow" style={{ padding: '18px 14px 8px' }}>Earlier</div>
      {earlier.map((n) => <NotifRow key={n.id} n={n} />)}
    </div>
  )
}
