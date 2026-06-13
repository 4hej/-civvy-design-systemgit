import React, { useState, useEffect } from 'react'
import {
  View, Text, FlatList, StyleSheet, Image, TouchableOpacity,
  ScrollView, SafeAreaView, RefreshControl,
} from 'react-native'
import { supabase } from '../lib/supabase'
import Avatar from '../components/Avatar'
import { colors, radius, typography } from '../theme'

function PostCard({ post, onLike }) {
  const [liked, setLiked] = useState(false)

  function handleLike() {
    setLiked((v) => !v)
    onLike?.(post.id, !liked)
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Avatar name={post.profiles?.full_name || 'U'} uri={post.profiles?.avatar_url} size="sm" />
        <View style={styles.cardMeta}>
          <Text style={styles.handle}>@{post.profiles?.handle || 'unknown'}</Text>
          <Text style={styles.time}>{new Date(post.created_at).toLocaleDateString()}</Text>
        </View>
      </View>

      {post.image_url && (
        <Image source={{ uri: post.image_url }} style={styles.postImage} resizeMode="cover" />
      )}

      <View style={styles.cardBody}>
        {post.title && <Text style={styles.postTitle}>{post.title}</Text>}
        <Text style={styles.caption}>{post.caption}</Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
            <Text style={[styles.actionIcon, liked && { color: colors.brand }]}>♥</Text>
            <Text style={styles.actionCount}>{(post.likes_count || 0) + (liked ? 1 : 0)}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>💬</Text>
            <Text style={styles.actionCount}>{post.comments_count || 0}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>↗</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default function FeedScreen() {
  const [posts, setPosts] = useState([])
  const [refreshing, setRefreshing] = useState(false)
  const [tab, setTab] = useState('home')

  async function loadPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*, profiles(full_name, handle, avatar_url)')
      .order('created_at', { ascending: false })
      .limit(20)
    if (data) setPosts(data)
  }

  useEffect(() => { loadPosts() }, [])

  async function onRefresh() {
    setRefreshing(true)
    await loadPosts()
    setRefreshing(false)
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <Text style={styles.wordmark}>civvy</Text>
      </View>

      <View style={styles.pillBar}>
        {['home', 'ambassadors', 'civvies'].map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)}
            style={[styles.pill, tab === t && styles.pillActive]}>
            <Text style={[styles.pillText, tab === t && styles.pillTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={posts}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => <PostCard post={item} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.brand} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.emptyText}>Follow people and organizations to see their posts.</Text>
          </View>
        }
        contentContainerStyle={posts.length === 0 && styles.emptyContainer}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  topBar: {
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: colors.borderSubtle,
    alignItems: 'center',
  },
  wordmark: { fontSize: 24, fontWeight: '900', color: colors.brand, fontStyle: 'italic', letterSpacing: -1 },
  pillBar: {
    flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 10,
    backgroundColor: colors.surface,
  },
  pill: {
    paddingHorizontal: 16, paddingVertical: 7, borderRadius: radius.full,
    backgroundColor: colors.surfaceSunken,
  },
  pillActive: { backgroundColor: colors.textStrong },
  pillText: { fontSize: 13, fontWeight: '600', color: colors.textSubtle },
  pillTextActive: { color: colors.white },
  card: {
    backgroundColor: colors.white, marginHorizontal: 12, marginBottom: 12,
    borderRadius: radius.lg, overflow: 'hidden',
    borderWidth: 1, borderColor: colors.borderSubtle,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 },
  cardMeta: { flex: 1 },
  handle: { fontSize: 14, fontWeight: '600', color: colors.textStrong },
  time: { fontSize: 12, color: colors.textMuted, marginTop: 1 },
  postImage: { width: '100%', aspectRatio: 1 },
  cardBody: { padding: 14 },
  postTitle: { fontSize: 17, fontWeight: '700', color: colors.textStrong, marginBottom: 6, lineHeight: 22 },
  caption: { fontSize: 14, color: colors.textBody, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 16, marginTop: 12 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionIcon: { fontSize: 18, color: colors.textSubtle },
  actionCount: { fontSize: 13, color: colors.textSubtle, fontWeight: '500' },
  empty: { alignItems: 'center', paddingHorizontal: 40, paddingTop: 20 },
  emptyContainer: { flex: 1, justifyContent: 'center' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.textStrong, marginBottom: 8 },
  emptyText: { fontSize: 14, color: colors.textSubtle, textAlign: 'center', lineHeight: 20 },
})
