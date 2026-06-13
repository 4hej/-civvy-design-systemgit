import React, { useState, useEffect } from 'react'
import {
  View, Text, FlatList, StyleSheet, Image,
  TouchableOpacity, SafeAreaView, Alert,
} from 'react-native'
import { supabase } from '../lib/supabase'
import Avatar from '../components/Avatar'
import Button from '../components/Button'
import { colors, radius } from '../theme'

export default function ProfileScreen() {
  const [profile, setProfile] = useState(null)
  const [posts, setPosts] = useState([])
  const [tab, setTab] = useState('grid')
  const [stats, setStats] = useState({ posts: 0, followers: 0, following: 0 })

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data: p } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    if (p) setProfile(p)

    const { data: myPosts } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
    if (myPosts) setPosts(myPosts)

    const { count: followerCount } = await supabase
      .from('follows')
      .select('*', { count: 'exact' })
      .eq('following_id', user.id)

    const { count: followingCount } = await supabase
      .from('follows')
      .select('*', { count: 'exact' })
      .eq('follower_id', user.id)

    setStats({ posts: myPosts?.length || 0, followers: followerCount || 0, following: followingCount || 0 })
  }

  async function handleSignOut() {
    Alert.alert('Sign out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => supabase.auth.signOut() },
    ])
  }

  if (!profile) return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.loading}><Text style={styles.loadingText}>Loading…</Text></View>
    </SafeAreaView>
  )

  const shown = tab === 'saved' ? posts.slice(0, 4) : posts

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.handle}>@{profile.handle}</Text>
        <TouchableOpacity onPress={handleSignOut}>
          <Text style={styles.settingsIcon}>⚙</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shown}
        keyExtractor={(p) => p.id}
        numColumns={3}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        ListHeaderComponent={
          <View>
            <View style={styles.infoRow}>
              <Avatar name={profile.full_name} size="xl" ring="brand" />
              <View style={styles.statsRow}>
                {[[stats.posts, 'Posts'], [stats.followers, 'Followers'], [stats.following, 'Following']].map(([n, l]) => (
                  <View key={l} style={styles.statItem}>
                    <Text style={styles.statNum}>{n}</Text>
                    <Text style={styles.statLabel}>{l}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.bio}>
              <Text style={styles.name}>{profile.full_name}</Text>
              {profile.bio && <Text style={styles.bioText}>{profile.bio}</Text>}
              {profile.location && (
                <Text style={styles.location}>📍 {profile.location}</Text>
              )}
            </View>

            <View style={styles.impact}>
              {[
                { value: '127', label: 'Impact score', color: colors.brand, bg: colors.brandSoft },
                { value: stats.posts, label: 'Posts', color: colors.slate600, bg: colors.slate50 },
                { value: '27', label: 'Causes', color: colors.green700, bg: colors.green100 },
              ].map((m) => (
                <View key={m.label} style={[styles.impactTile, { backgroundColor: m.bg }]}>
                  <Text style={[styles.impactVal, { color: m.color }]}>{m.value}</Text>
                  <Text style={styles.impactLabel}>{m.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.btnRow}>
              <Button pill fullWidth>Edit profile</Button>
              <Button variant="secondary" pill fullWidth>Share profile</Button>
            </View>

            <View style={styles.tabBar}>
              {[['grid', '⊞'], ['saved', '🔖']].map(([id, icon]) => (
                <TouchableOpacity key={id} onPress={() => setTab(id)}
                  style={[styles.tabBtn, tab === id && styles.tabBtnActive]}>
                  <Text style={styles.tabIcon}>{icon}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.gridCell}>
            {item.image_url
              ? <Image source={{ uri: item.image_url }} style={styles.gridImg} resizeMode="cover" />
              : <View style={[styles.gridImg, { backgroundColor: colors.surfaceSunken, alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={styles.gridPlaceholder}>📝</Text>
                </View>
            }
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No posts yet</Text>
            <Text style={styles.emptyText}>Share what's happening in your community.</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: colors.textSubtle, fontSize: 15 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  handle: { fontSize: 20, fontWeight: '800', color: colors.textStrong, letterSpacing: -0.5 },
  settingsIcon: { fontSize: 22, color: colors.textSubtle },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 16, paddingBottom: 12 },
  statsRow: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '800', color: colors.textStrong },
  statLabel: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  bio: { paddingHorizontal: 16, paddingBottom: 14 },
  name: { fontSize: 15, fontWeight: '700', color: colors.textStrong },
  bioText: { fontSize: 14, color: colors.textBody, lineHeight: 20, marginTop: 4 },
  location: { fontSize: 12, color: colors.textSubtle, marginTop: 6 },
  impact: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 14 },
  impactTile: { flex: 1, padding: 12, borderRadius: radius.md, alignItems: 'center' },
  impactVal: { fontSize: 20, fontWeight: '800' },
  impactLabel: { fontSize: 11, color: colors.textMuted, marginTop: 4, textAlign: 'center' },
  btnRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 16 },
  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.borderSubtle },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabBtnActive: { borderBottomWidth: 2, borderBottomColor: colors.textStrong },
  tabIcon: { fontSize: 20 },
  gridRow: { gap: 2 },
  gridContent: { gap: 2 },
  gridCell: { flex: 1 / 3, aspectRatio: 1 },
  gridImg: { width: '100%', height: '100%' },
  gridPlaceholder: { fontSize: 24 },
  empty: { alignItems: 'center', paddingHorizontal: 40, paddingTop: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: colors.textStrong, marginBottom: 6 },
  emptyText: { fontSize: 14, color: colors.textSubtle, textAlign: 'center', lineHeight: 20 },
})
