import React, { useState, useRef } from 'react'
import IOSFrame from './layout/IOSFrame'
import TopBar from './layout/TopBar'
import TabBar from './layout/TabBar'
import FeedScreen from './screens/FeedScreen'
import ExploreScreen from './screens/ExploreScreen'
import ComposeScreen from './screens/ComposeScreen'
import ActivityScreen from './screens/ActivityScreen'
import CommunityScreen from './screens/CommunityScreen'
import ProfileScreen from './screens/ProfileScreen'

const STATUS_INSET = 56

export default function App() {
  const [tab, setTab] = useState('feed')
  const [composing, setComposing] = useState(false)
  const scrollRef = useRef(null)

  const open = (id) => {
    if (id === 'compose') { setComposing(true); return }
    setTab(id)
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }

  const hasTopBar = ['feed', 'explore', 'alerts', 'profile'].includes(tab)

  let screen
  if (tab === 'feed') screen = <FeedScreen onOpenClips={() => open('community')} />
  else if (tab === 'explore') screen = <ExploreScreen topInset={0} />
  else if (tab === 'community') screen = <CommunityScreen topInset={STATUS_INSET} />
  else if (tab === 'alerts') screen = <ActivityScreen topInset={0} />
  else if (tab === 'profile') screen = <ProfileScreen topInset={0} />

  return (
    <div style={{
      background: '#E7E2DA',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      boxSizing: 'border-box',
    }}>
      <IOSFrame>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--surface-page)' }}>
          {composing ? (
            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', background: 'var(--surface-page)' }}>
              <ComposeScreen topInset={STATUS_INSET} onClose={() => setComposing(false)} />
            </div>
          ) : (
            <>
              {hasTopBar && <TopBar onProfile={() => open('profile')} />}
              <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', WebkitOverflowScrolling: 'touch' }}>
                {screen}
              </div>
              <TabBar active={tab} onChange={open} />
            </>
          )}
        </div>
      </IOSFrame>
    </div>
  )
}
