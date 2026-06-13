import React, { useState } from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import Badge from '../components/Badge'
import Button from '../components/Button'
import { users } from '../data/index'

const CAT_LABEL = {
  environment: 'Environment', economy: 'Economy', justice: 'Justice',
  community: 'Community', democracy: 'Democracy',
}

function fmt(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : '' + n }

const plainBtn = {
  appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: 0,
}

function IconBtn({ label, onClick, children }) {
  return (
    <button aria-label={label} onClick={onClick} style={{ ...plainBtn, width: 42, height: 42, borderRadius: 10 }}>
      {children}
    </button>
  )
}

function ActionBlock({ action, onAct, acted }) {
  return (
    <div style={{
      margin: '12px 14px 0', padding: 14, borderRadius: 'var(--radius-md)',
      background: 'var(--surface-sunken)', border: '1px solid var(--border-subtle)',
    }}>
      <div style={{ font: 'var(--type-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{action.stat}</div>
      <div style={{ height: 7, borderRadius: 99, background: 'var(--neutral-200)', marginTop: 10, overflow: 'hidden' }}>
        <div style={{ width: action.pct + '%', height: '100%', borderRadius: 99, background: 'var(--grad-civic)' }} />
      </div>
      <div style={{ marginTop: 12 }}>
        <Button variant={acted ? 'secondary' : 'gradient'} pill fullWidth onClick={onAct}
          iconLeft={<Icon name={acted ? 'check' : action.icon} size={17} color="currentColor" stroke={2} />}>
          {acted ? 'Counted — thank you' : action.label}
        </Button>
      </div>
    </div>
  )
}

export default function PostCard({ post }) {
  const u = users[post.user]
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [acted, setActed] = useState(false)
  const [burst, setBurst] = useState(false)
  const likeN = post.likes + (liked ? 1 : 0)

  const doubleTap = () => {
    setLiked(true)
    setBurst(true)
    setTimeout(() => setBurst(false), 700)
  }

  return (
    <article style={{ background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px' }}>
        <Avatar name={u.name} size="sm" ring={u.kind === 'org' ? 'brand' : 'none'} verified={u.verified} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: 'var(--type-label)', color: 'var(--text-strong)' }}>{u.handle}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)' }}>
            <Icon name="mapPin" size={12} color="var(--text-subtle)" />
            {u.loc}
          </div>
        </div>
        <Badge category={post.category}>{CAT_LABEL[post.category]}</Badge>
        <button aria-label="More" style={plainBtn}><Icon name="more" size={20} color="var(--text-muted)" /></button>
      </div>

      <div onDoubleClick={doubleTap} style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--slate-100)' }}>
        <img src={post.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <span aria-hidden="true" style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: `translate(-50%, -50%) scale(${burst ? 1 : 0.4})`,
          opacity: burst ? 1 : 0, pointerEvents: 'none',
          transition: 'opacity 0.25s var(--ease-out), transform 0.25s var(--ease-out)',
        }}>
          <Icon name="heart" size={84} fill="rgba(250,248,245,0.92)" color="rgba(250,248,245,0.92)" />
        </span>
        <span style={{
          position: 'absolute', top: 10, left: 10, font: 'var(--type-label)', fontSize: 12,
          color: '#fff', background: 'rgba(28,26,24,0.6)', backdropFilter: 'var(--blur-sm)',
          WebkitBackdropFilter: 'var(--blur-sm)', padding: '5px 10px', borderRadius: 99,
        }}>{post.tags[0]}</span>
        <span style={{
          position: 'absolute', top: 10, right: 10, font: 'var(--type-eyebrow)',
          letterSpacing: 'var(--tracking-wide)', padding: '5px 10px', borderRadius: 99,
          background: u.kind === 'org' ? 'var(--brand)' : 'rgba(250,248,245,0.88)',
          color: u.kind === 'org' ? 'var(--text-on-brand)' : 'var(--text-muted)',
        }}>{u.kind === 'org' ? 'Ambassador' : 'Civvie'}</span>
        {post.video && (
          <span style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 52, height: 52, borderRadius: '50%', background: 'rgba(28,26,24,0.45)',
            backdropFilter: 'var(--blur-sm)', WebkitBackdropFilter: 'var(--blur-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none',
          }}>
            <Icon name="play" size={22} color="#fff" fill="#fff" stroke={1} style={{ marginLeft: 3 }} />
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2, padding: '8px 8px 0' }}>
        <IconBtn label="Like" onClick={() => setLiked((v) => !v)}>
          <Icon name="heart" size={26} fill={liked ? 'var(--brand)' : 'none'} color={liked ? 'var(--brand)' : 'var(--text-strong)'} />
        </IconBtn>
        <IconBtn label="Comment"><Icon name="comment" size={25} color="var(--text-strong)" /></IconBtn>
        <IconBtn label="Share"><Icon name="share" size={24} color="var(--text-strong)" /></IconBtn>
        <div style={{ flex: 1 }} />
        <IconBtn label="Save" onClick={() => setSaved((v) => !v)}>
          <Icon name="bookmark" size={25} fill={saved ? 'var(--text-strong)' : 'none'} color="var(--text-strong)" />
        </IconBtn>
      </div>

      {post.action && <ActionBlock action={post.action} onAct={() => setActed(true)} acted={acted} />}

      <div style={{ padding: '10px 14px 0' }}>
        <div style={{ font: 'var(--type-label)', color: 'var(--text-strong)' }}>{fmt(likeN)} resonated</div>
        {post.title && (
          <h3 style={{ font: 'var(--weight-bold) 18px/var(--leading-snug) var(--font-display)', color: 'var(--text-strong)', marginTop: 8 }}>
            {post.title}
          </h3>
        )}
        <p style={{ font: 'var(--type-body)', fontSize: 14, color: 'var(--text-body)', marginTop: 6 }}>
          <span style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{u.handle}</span>{' '}{post.caption}
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
          {post.tags.map((t) => <span key={t} style={{ font: 'var(--type-label)', color: 'var(--text-link)' }}>{t}</span>)}
        </div>
        <div style={{ font: 'var(--type-body-sm)', fontSize: 13, color: 'var(--text-subtle)', marginTop: 8 }}>
          View all {post.comments} comments · {post.time}
        </div>
      </div>
    </article>
  )
}
