import React, { useState, useEffect } from 'react'
import {
  View, Text, TextInput, FlatList, TouchableOpacity,
  StyleSheet, Image, ScrollView, SafeAreaView,
} from 'react-native'
import { supabase } from '../lib/supabase'
import { colors, radius } from '../theme'

const TOPICS = [
  { id: 'all', label: 'All', emoji: '✨' },
  { id: 'voting', label: 'Voting', emoji: '🗳️' },
  { id: 'environment', label: 'Environment', emoji: '🌿' },
  { id: 'education', label: 'Education', emoji: '📚' },
  { id: 'housing', label: 'Housing', emoji: '🏠' },
  { id: 'health', label: 'Health', emoji: '💊' },
  { id: 'justice', label: 'Justice', emoji: '⚖️' },
]

const CAT_COLOR = {
  community: '#2563EB', democracy: '#7C3AED', environment: '#059669',
  justice: '#D97706', economy: '#DC2626',
}

export default function ExploreScreen() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('all')
  const [results, setResults] = useState([])
  const [profiles, setProfiles] = useState([])

  useEffect(() => {
    search()
  }, [query, topic])

  async function search() {
    let q = supabase
      .from('posts')
      .select('*, profiles(full_name, handle, avatar_url)')
      .order('created_at', { ascending: false })
      .limit(20)

    if (query.trim()) q = q.ilike('caption', `%${query.trim()}%`)
    if (topic !== 'all') q = q.eq('category', topic)

    const { data } = await q
    if (data) setResults(data)

    if (query.trim()) {
      const { data: pd } = await supabase
        .from('profiles')
        .select('*')
        .or(`full_name.ilike.%${query}%,handle.ilike.%${query}%`)
        .limit(5)
      if (pd) setProfiles(pd)
    } else {
      setProfiles([])
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.input}
          placeholder="Search posts, people, topics…"
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.topicRow} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
        {TOPICS.map((t) => (
          <TouchableOpacity key={t.id} onPress={() => setTopic(t.id)}
            style={[styles.topicChip, topic === t.id && styles.topicChipActive]}>
            <Text style={styles.topicEmoji}>{t.emoji}</Text>
            <Text style={[styles.topicLabel, topic === t.id && styles.topicLabelActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={results}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={[styles.gridItem, index % 3 === 0 && styles.featured]}>
            {item.image_url
              ? <Image source={{ uri: item.image_url }} style={styles.gridImg} resizeMode="cover" />
              : <View style={[styles.gridImg, { backgroundColor: CAT_COLOR[item.category] || colors.brandSoft, alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={styles.gridText}>{item.caption?.slice(0, 40)}</Text>
                </View>
            }
          </TouchableOpacity>
        )}
        ListHeaderComponent={
          profiles.length > 0 ? (
            <View style={styles.peopleSection}>
              <Text style={styles.sectionLabel}>People</Text>
              {profiles.map((p) => (
                <TouchableOpacity key={p.id} style={styles.personRow}>
                  <View style={styles.personAvatar}>
                    <Text style={styles.personInitial}>{p.full_name?.[0] || '?'}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.personName}>{p.full_name}</Text>
                    <Text style={styles.personHandle}>@{p.handle}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No results yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    margin: 12, paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: colors.white, borderRadius: radius.full,
    borderWidth: 1, borderColor: colors.borderSubtle,
  },
  searchIcon: { fontSize: 16 },
  input: { flex: 1, fontSize: 15, color: colors.textStrong },
  clearIcon: { fontSize: 14, color: colors.textMuted, paddingHorizontal: 4 },
  topicRow: { maxHeight: 48, marginBottom: 8 },
  topicChip: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.full,
    backgroundColor: colors.surfaceSunken, borderWidth: 1, borderColor: colors.borderSubtle,
  },
  topicChipActive: { backgroundColor: colors.textStrong, borderColor: colors.textStrong },
  topicEmoji: { fontSize: 14 },
  topicLabel: { fontSize: 13, fontWeight: '600', color: colors.textSubtle },
  topicLabelActive: { color: colors.white },
  row: { gap: 2 },
  grid: { gap: 2, paddingBottom: 20 },
  gridItem: { flex: 1, aspectRatio: 1, overflow: 'hidden' },
  featured: { flex: 2 },
  gridImg: { width: '100%', height: '100%' },
  gridText: { fontSize: 11, color: '#fff', fontWeight: '600', textAlign: 'center', padding: 8 },
  peopleSection: { padding: 16 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: colors.textMuted, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 12 },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  personAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  personInitial: { color: '#fff', fontWeight: '700', fontSize: 16 },
  personName: { fontSize: 14, fontWeight: '600', color: colors.textStrong },
  personHandle: { fontSize: 12, color: colors.textSubtle },
  empty: { alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 15, color: colors.textSubtle },
})
