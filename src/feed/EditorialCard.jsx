import React, { useState } from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import { users } from '../data/index'

function fmt(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : '' + n }

const plainBtn = {
  appearance: 'none', border: 'none', background: 'transparent', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: 0,
}

export default function EditorialCard({ post }) {
  const u = users[post.user]
  const [liked, setLiked] = useState(false)
  const likeN = post.likes + (liked ? 1 : 0)

  return (
    <article style={{
      margin: '0 14px 14px', background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
    }}>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: 'var(--slate-100)' }}>
        <img src={post.image} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(28,26,24,0.3), rgba(28,26,24,0))' }} />
        <span style={{
          position: 'absolute', top: 12, left: 12, font: 'var(--type-eyebrow)',
          letterSpacing: 'var(--tracking-wide)', padding: '5px 10px', borderRadius: 99,
          background: 'rgba(250,248,245,0.92)', color: `var(--cat-${post.category})`,
        }}>{post.topic}</span>
      </div>

      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={u.name} size="xs" verified={u.verified} />
          <span style={{ font: 'var(--type-label)', fontSize: 13, color: 'var(--text-strong)' }}>{u.name}</span>
          <span style={{ font: 'var(--type-body-sm)', fontSize: 12, color: 'var(--text-subtle)', marginLeft: 'auto' }}>{post.timeAgo}</span>
        </div>

        <h3 style={{ font: 'var(--weight-bold) 18px/var(--leading-snug) var(--font-display)', color: 'var(--text-strong)', marginTop: 10 }}>
          {post.headline}
        </h3>
        <p style={{ font: 'var(--type-body)', fontSize: 14, color: 'var(--text-muted)', marginTop: 6 }}>
          {post.body}
        </p>

        <div style={{ marginTop: 14 }}>
          <Button variant="gradient" pill fullWidth size="sm">{post.cta}</Button>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, paddingTop: 12,
          borderTop: '1px solid var(--border-subtle)',
        }}>
          <button aria-label="Like" onClick={() => setLiked((v) => !v)} style={plainBtn}>
            <Icon name="heart" size={19} fill={liked ? 'var(--brand)' : 'none'} color={liked ? 'var(--brand)' : 'var(--text-strong)'} />
            <span style={{ font: 'var(--type-label)', fontSize: 13, color: 'var(--text-body)' }}>{fmt(likeN)}</span>
          </button>
          <button aria-label="Comment" style={plainBtn}>
            <Icon name="comment" size={18} color="var(--text-strong)" />
            <span style={{ font: 'var(--type-label)', fontSize: 13, color: 'var(--text-body)' }}>{post.comments}</span>
          </button>
          <button aria-label="Share" style={{ ...plainBtn, marginLeft: 'auto' }}>
            <Icon name="share" size={18} color="var(--text-strong)" />
            <span style={{ font: 'var(--type-label)', fontSize: 13, color: 'var(--text-body)' }}>Share</span>
          </button>
        </div>
      </div>
    </article>
  )
}
