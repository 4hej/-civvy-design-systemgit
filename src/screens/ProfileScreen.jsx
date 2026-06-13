import React, { useState } from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import { users, profile } from '../data/index'

const IMPACT = [
  { value: '127', label: 'Impact score', color: 'var(--brand)', bg: 'var(--brand-soft)' },
  { value: '8', label: 'Events led', color: 'var(--slate-600)', bg: 'var(--slate-50)' },
  { value: '27', label: 'Causes', color: 'var(--green-700)', bg: 'var(--green-100)' },
]

export default function ProfileScreen({ topInset }) {
  const p = profile
  const u = users[p.user]
  const [tab, setTab] = useState('grid')
  const saved = p.grid.slice(0, 4)
  const shown = tab === 'saved' ? saved : p.grid

  return (
    <div style={{ paddingTop: topInset, paddingBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px 0' }}>
        <h1 style={{ font: 'var(--weight-bold) 22px/1 var(--font-display)', letterSpacing: 'var(--tracking-tight)' }}>{u.handle}</h1>
        <button aria-label="Settings" style={{
          appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
          width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 0,
        }}>
          <Icon name="settings" size={21} color="var(--text-strong)" />
        </button>
      </div>

      <div style={{ padding: '12px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Avatar name={u.name} size="xl" ring="brand" verified={u.verified} />
          <div style={{ flex: 1, display: 'flex', justifyContent: 'space-around' }}>
            {[[p.stats.posts, 'Posts'], [p.stats.allies, 'Followers'], [p.stats.following, 'Following']].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ font: 'var(--weight-bold) 20px/1 var(--font-display)', color: 'var(--text-strong)' }}>{n}</div>
                <div style={{ font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <span style={{ font: 'var(--type-h3)', fontSize: 16, color: 'var(--text-strong)' }}>{u.name}</span>
          <div style={{ font: 'var(--type-body-sm)', fontSize: 13, color: 'var(--text-subtle)', marginTop: 2 }}>Organizer</div>
          <p style={{ font: 'var(--type-body)', fontSize: 14, color: 'var(--text-body)', marginTop: 6 }}>{p.bio}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)' }}>
              <Icon name="mapPin" size={13} color="currentColor" /> {u.loc}
            </span>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-link)' }}>
              <Icon name="link" size={13} color="currentColor" /> civvy.bio/{u.name.split(' ')[0].toLowerCase()}
            </a>
          </div>
        </div>

        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {IMPACT.map((m) => (
            <div key={m.label} style={{
              padding: '16px 10px', borderRadius: 'var(--radius-md)', background: m.bg, textAlign: 'center',
            }}>
              <div style={{ font: 'var(--weight-bold) 22px/1 var(--font-display)', color: m.color }}>{m.value}</div>
              <div className="civvy-eyebrow" style={{ marginTop: 7 }}>{m.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Button pill fullWidth>Edit profile</Button>
          <Button variant="secondary" pill fullWidth>Share profile</Button>
        </div>
      </div>

      <div style={{ display: 'flex', marginTop: 18, borderBottom: '1px solid var(--border-subtle)' }}>
        {[['grid', 'grid', 'Posts'], ['saved', 'bookmark', 'Saved']].map(([id, icon, label]) => {
          const on = tab === id
          return (
            <button key={id} aria-label={label} onClick={() => setTab(id)} style={{
              appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
              flex: 1, padding: '12px 0 11px', display: 'inline-flex', justifyContent: 'center',
              borderBottom: '2px solid ' + (on ? 'var(--text-strong)' : 'transparent'),
              marginBottom: -1,
            }}>
              <Icon name={icon} size={21} stroke={on ? 2 : 1.6}
                color={on ? 'var(--text-strong)' : 'var(--text-subtle)'} />
            </button>
          )
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2 }}>
        {shown.map((src, i) => (
          <div key={i} style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--slate-100)' }}>
            <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </div>
    </div>
  )
}
