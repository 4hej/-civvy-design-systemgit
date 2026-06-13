import React, { useState, useEffect, useRef } from 'react'
import Icon from '../icons/Icon'
import Avatar from '../components/Avatar'
import { users, clips, starred } from '../data/index'

const railBtn = {
  appearance: 'none', border: 'none', cursor: 'pointer',
  width: 44, height: 44, borderRadius: '50%',
  background: 'rgba(28, 26, 24, 0.35)', backdropFilter: 'var(--blur-sm)',
  WebkitBackdropFilter: 'var(--blur-sm)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
}

function RailAction({ icon, label, active, onClick, fill }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      <button onClick={onClick} aria-label={icon} style={railBtn}>
        <Icon name={icon} size={22} stroke={1.8}
          color={active ? 'var(--red-300)' : '#fff'}
          fill={active ? 'var(--red-300)' : (fill || 'none')} />
      </button>
      <span style={{
        font: 'var(--type-eyebrow)', fontSize: 'var(--text-2xs)', color: '#fff',
      }}>{label}</span>
    </div>
  )
}

function Clip({ clip }) {
  const u = users[clip.user]
  const [liked, setLiked] = useState(false)
  const likes = clip.likes + (liked ? 1 : 0)

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%', flex: 'none',
      scrollSnapAlign: 'start', scrollSnapStop: 'always',
      background: 'var(--neutral-900)', overflow: 'hidden',
    }}>
      <img src={clip.thumbnail} alt={clip.caption}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(28,26,24,0.82) 0%, rgba(28,26,24,0) 45%, rgba(28,26,24,0.25) 100%)',
      }} />

      {/* Center play affordance */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
        justifyContent: 'center', pointerEvents: 'none',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.14)',
          backdropFilter: 'var(--blur-sm)', WebkitBackdropFilter: 'var(--blur-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="play" size={26} color="#fff" fill="#fff" stroke={1} style={{ marginLeft: 3 }} />
        </div>
      </div>

      {/* Right action rail */}
      <div style={{
        position: 'absolute', right: 10, bottom: 96,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18,
      }}>
        <RailAction icon="heart" label={likes.toLocaleString()} active={liked}
          onClick={() => setLiked(!liked)} />
        <RailAction icon="comment" label={String(clip.comments)} />
        <RailAction icon="share" label="Share" />
      </div>

      {/* Bottom info */}
      <div style={{ position: 'absolute', left: 14, right: 68, bottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Avatar name={u.name} size="sm" verified={u.verified} />
          <span style={{
            font: 'var(--type-label)', fontSize: 'var(--text-sm)',
            fontFamily: 'var(--font-display)', color: '#fff',
          }}>@{u.handle}</span>
        </div>
        <span style={{
          display: 'inline-block', font: 'var(--type-eyebrow)', letterSpacing: 'var(--tracking-wide)',
          color: '#fff', background: `var(--cat-${clip.category})`,
          padding: '4px 10px', borderRadius: 999, marginBottom: 6,
        }}>{clip.topic}</span>
        <p style={{
          margin: 0, font: 'var(--type-body-sm)', lineHeight: 'var(--leading-snug)',
          color: 'var(--text-on-dark)',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{clip.caption}</p>
        <span style={{
          display: 'block', marginTop: 6, font: 'var(--type-body-sm)',
          fontSize: 'var(--text-2xs)', color: 'rgba(250,248,245,0.6)',
        }}>{clip.views} views · {clip.duration} · {clip.timeAgo}</span>
      </div>
    </div>
  )
}

export default function CommunityScreen({ topInset = 0 }) {
  const [headerVisible, setHeaderVisible] = useState(true)
  const hideTimer = useRef(null)

  const showHeader = () => {
    setHeaderVisible(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setHeaderVisible(false), 3000)
  }

  useEffect(() => {
    hideTimer.current = setTimeout(() => setHeaderVisible(false), 3000)
    return () => clearTimeout(hideTimer.current)
  }, [])

  return (
    <div
      onTouchStart={showHeader} onMouseMove={showHeader} onClick={showHeader}
      style={{ position: 'relative', height: '100%', background: 'var(--neutral-900)' }}
    >
      {/* Auto-hiding header */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 40,
        paddingTop: topInset,
        background: 'linear-gradient(to bottom, rgba(28,26,24,0.7), rgba(28,26,24,0))',
        opacity: headerVisible ? 1 : 0,
        transform: headerVisible ? 'translateY(0)' : 'translateY(-10px)',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
        pointerEvents: headerVisible ? 'auto' : 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, padding: '0 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="star" size={17} color="var(--red-300)" fill="var(--red-300)" stroke={1.5} />
            <h1 style={{ margin: 0, font: 'var(--type-h3)', fontSize: 'var(--text-base)', fontFamily: 'var(--font-display)', color: '#fff' }}>
              My Community
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex' }}>
              {starred.slice(0, 3).map((id, i) => (
                <span key={id} style={{ marginLeft: i === 0 ? 0 : -8 }}>
                  <Avatar name={users[id].name} size="xs" />
                </span>
              ))}
            </div>
            <button style={{
              appearance: 'none', cursor: 'pointer', background: 'transparent',
              border: '1px solid rgba(255,255,255,0.35)', borderRadius: 999,
              padding: '5px 12px', font: 'var(--type-label)', fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.85)',
            }}>
              Manage
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen snap-scroll clip feed */}
      <div className="cvy-clipfeed" style={{
        height: '100%', overflowY: 'scroll',
        scrollSnapType: 'y mandatory', scrollbarWidth: 'none',
      }}>
        {clips.map((clip) => (
          <Clip key={clip.id} clip={clip} />
        ))}
      </div>
    </div>
  )
}
