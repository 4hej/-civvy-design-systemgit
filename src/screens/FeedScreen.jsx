import React, { useState } from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import PostCard from '../feed/PostCard'
import EditorialCard from '../feed/EditorialCard'
import { users, posts, clips, catchUp, editorialPosts } from '../data/index'

function SectionHeader({ title, onSeeAll }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 14px 10px' }}>
      <h2 style={{ font: 'var(--weight-bold) 20px/1 var(--font-display)', color: 'var(--text-strong)', letterSpacing: 'var(--tracking-tight)' }}>
        {title}
      </h2>
      {onSeeAll && (
        <button onClick={onSeeAll} style={{
          appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', gap: 2, padding: 0,
          font: 'var(--type-label)', fontSize: 13, color: 'var(--text-link)',
        }}>
          See all <Icon name="chevronRight" size={15} color="currentColor" stroke={2.2} />
        </button>
      )}
    </div>
  )
}

function PillBar({ value, onChange }) {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'ambassadors', label: 'Ambassadors' },
    { id: 'civvies', label: 'Civvies' },
  ]
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 20, padding: '8px 14px',
      background: 'var(--glass-bg)', backdropFilter: 'var(--blur-md)',
      WebkitBackdropFilter: 'var(--blur-md)', borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--surface-sunken)', borderRadius: 999 }}>
        {items.map((it) => {
          const on = value === it.id
          return (
            <button key={it.id} onClick={() => onChange(it.id)} style={{
              appearance: 'none', border: 'none', cursor: 'pointer', flex: 1,
              padding: '7px 0', borderRadius: 999,
              background: on ? 'var(--brand)' : 'transparent',
              color: on ? 'var(--text-on-brand)' : 'var(--text-muted)',
              font: 'var(--type-label)', fontSize: 'var(--text-sm)',
              transition: 'background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
            }}>
              {it.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function AmbassadorRail() {
  const orgs = Object.entries(users).filter(([, u]) => u.kind === 'org')
  return (
    <div style={{ display: 'flex', gap: 16, padding: '12px 14px', overflowX: 'auto', background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
      {orgs.map(([id, u]) => (
        <button key={id} style={{
          appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 'none', width: 68, padding: 0,
        }}>
          <Avatar name={u.name} size="lg" ring="brand" verified={u.verified} />
          <span style={{
            font: 'var(--type-body-sm)', fontSize: 11, color: 'var(--text-muted)',
            maxWidth: 68, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{u.name}</span>
        </button>
      ))}
    </div>
  )
}

function CatchUpCard({ item }) {
  const u = item.user ? users[item.user] : null
  return (
    <div style={{
      display: 'flex', gap: 12, padding: 12, marginBottom: 8,
      background: 'var(--surface-card)', borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)',
    }}>
      {u ? (
        <Avatar name={u.name} size="md" verified={u.verified} />
      ) : (
        <span style={{
          width: 44, height: 44, borderRadius: '50%', flex: 'none',
          background: 'var(--brand-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="users" size={20} color="var(--brand)" />
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <div style={{ flex: 1, minWidth: 0, font: 'var(--type-body-sm)', color: 'var(--text-subtle)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            <strong style={{ font: 'var(--type-label)', fontSize: 14, color: 'var(--text-strong)' }}>{item.actor}</strong>
            {' '}{item.action}
          </div>
          <span style={{ font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)', flex: 'none' }}>{item.time}</span>
        </div>
        <div style={{ font: 'var(--type-label)', fontSize: 14, color: 'var(--text-strong)', marginTop: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.title}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
          <span style={{ flex: 1, minWidth: 0, font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {item.meta}
          </span>
          <Badge variant={item.chipCategory ? 'soft' : 'neutral'} category={item.chipCategory}>{item.chip}</Badge>
        </div>
      </div>
    </div>
  )
}

function CatchUpSection({ items, onSeeAll }) {
  return (
    <div>
      <SectionHeader title="Catch Up" onSeeAll={onSeeAll} />
      <div style={{ padding: '0 14px' }}>
        {items.map((item) => <CatchUpCard key={item.id} item={item} />)}
      </div>
    </div>
  )
}

function ClipsStrip({ title, items, onOpenClips }) {
  return (
    <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: 8, paddingBottom: 4 }}>
      <SectionHeader title={title} onSeeAll={onOpenClips} />
      <div style={{ display: 'flex', gap: 10, padding: '0 14px', overflowX: 'auto' }}>
        {items.map((c) => {
          const u = users[c.user]
          return (
            <div key={c.id} style={{ flex: 'none', width: 138 }}>
              <button onClick={onOpenClips} style={{
                appearance: 'none', border: 'none', cursor: 'pointer', padding: 0,
                position: 'relative', width: '100%', aspectRatio: '9 / 16', borderRadius: 'var(--radius-md)',
                overflow: 'hidden', background: 'var(--slate-200)', textAlign: 'left', display: 'block',
              }}>
                <img src={c.thumbnail} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,26,24,0.75), rgba(28,26,24,0) 50%)' }} />
                <span style={{
                  position: 'absolute', top: 8, right: 8, font: 'var(--type-mono)', fontSize: 10,
                  color: '#fff', background: 'rgba(28,26,24,0.55)', padding: '2px 6px', borderRadius: 99,
                }}>{c.duration}</span>
                <span style={{
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                  width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name="play" size={17} color="#fff" fill="#fff" stroke={1} style={{ marginLeft: 2 }} />
                </span>
                <div style={{ position: 'absolute', left: 9, right: 9, bottom: 9 }}>
                  <div style={{ font: 'var(--type-label)', fontSize: 12, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.topic}
                  </div>
                  <div style={{ font: 'var(--type-body-sm)', fontSize: 11, color: 'rgba(250,248,245,0.75)', marginTop: 2 }}>
                    {c.views} views
                  </div>
                </div>
              </button>
              <div style={{ font: 'var(--type-body-sm)', fontSize: 13, color: 'var(--text-muted)', marginTop: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {u.name}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const CLIPS_TITLE = { home: 'Civic Clips', ambassadors: 'Org Clips', civvies: 'Creator Clips' }

export default function FeedScreen({ onOpenClips }) {
  const [feed, setFeed] = useState('home')
  const match = (kind) => feed === 'home' || (feed === 'ambassadors' ? kind === 'org' : kind !== 'org')

  const cu = catchUp.filter((i) => match(i.kind)).slice(0, 5)
  const stripClips = clips.filter((c) => match(users[c.user].kind))
  const feedPosts = posts.filter((p) => match(users[p.user].kind))

  return (
    <div>
      <PillBar value={feed} onChange={setFeed} />
      {feed === 'ambassadors' && <AmbassadorRail />}
      <CatchUpSection items={cu} />
      <ClipsStrip title={CLIPS_TITLE[feed]} items={stripClips} onOpenClips={onOpenClips} />
      <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: 8 }}>
        <SectionHeader title="Your Feed" />
        {feed === 'ambassadors'
          ? editorialPosts.map((p) => <EditorialCard key={p.id} post={p} />)
          : feedPosts.map((p) => <PostCard key={p.id} post={p} />)}
      </div>
      <div style={{ textAlign: 'center', padding: '22px 0 28px', font: 'var(--type-body-sm)', color: 'var(--text-subtle)' }}>
        You're all caught up · scroll with purpose
      </div>
    </div>
  )
}
