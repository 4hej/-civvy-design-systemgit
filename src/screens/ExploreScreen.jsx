import React, { useState } from 'react'
import Icon from '../icons/Icon'
import Input from '../components/Input'
import { exploreTopics, exploreGrid } from '../data/index'

function TopicChip({ topic, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none', cursor: 'pointer', flex: 'none',
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '7px 13px', borderRadius: 999,
      border: '1px solid ' + (active ? 'transparent' : 'var(--border-default)'),
      background: active ? (topic.category ? `var(--cat-${topic.category})` : 'var(--brand)') : 'var(--surface-card)',
      color: active ? 'var(--text-on-brand)' : 'var(--text-muted)',
      font: 'var(--type-label)', fontSize: 13,
      transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
    }}>
      <span aria-hidden="true">{topic.emoji}</span> {topic.label}
    </button>
  )
}

export default function ExploreScreen({ topInset }) {
  const [activeTopic, setActiveTopic] = useState('all')
  return (
    <div style={{ paddingTop: topInset }}>
      <div style={{ padding: '12px 14px 8px', position: 'sticky', top: topInset, zIndex: 10, background: 'var(--surface-page)' }}>
        <Input placeholder="Search topics, organizations, creators…"
          iconLeft={<Icon name="search" size={17} color="var(--text-subtle)" />} />
      </div>

      <div style={{ padding: '2px 14px 12px', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {exploreTopics.map((t) => (
          <TopicChip key={t.id} topic={t} active={activeTopic === t.id} onClick={() => setActiveTopic(t.id)} />
        ))}
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 'auto',
        gridAutoFlow: 'dense', gap: 2, padding: '0 2px 2px',
      }}>
        {exploreGrid.map((g) => (
          <div key={g.seed} style={{
            position: 'relative', aspectRatio: '1 / 1', background: 'var(--slate-100)',
            borderRadius: 2, overflow: 'hidden', cursor: 'pointer',
            gridColumn: g.featured ? 'span 2' : 'span 1',
            gridRow: g.featured ? 'span 2' : 'span 1',
          }}>
            <img src={g.src} alt="" loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </div>
    </div>
  )
}
