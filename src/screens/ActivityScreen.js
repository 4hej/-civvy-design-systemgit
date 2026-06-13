import React, { useState, useEffect } from 'react'
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native'
import { supabase } from '../lib/supabase'
import { colors, radius } from '../theme'

function NotifRow({ notif }) {
  const typeIcon = {
    like: '♥', comment: '💬', follow: '👤', ambassador: '✓', campaign: '📢',
  }

  return (
    <TouchableOpacity style={[styles.row, notif.is_read === false && styles.rowUnread]}>
      <View style={styles.iconWrap}>
        <Text style={styles.iconText}>{typeIcon[notif.type] || '🔔'}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.text} numberOfLines={2}>{notif.message}</Text>
        <Text style={styles.time}>{notif.time_ago || 'recently'}</Text>
      </View>
      {notif.is_read === false && <View style={styles.dot} />}
    </TouchableOpacity>
  )
}

export default function ActivityScreen() {
  const [notifs, setNotifs] = useState([])

  useEffect(() => {
    loadNotifs()
  }, [])

  async function loadNotifs() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(30)
    if (data) setNotifs(data)
  }

  const newNotifs = notifs.filter((n) => n.is_read === false)
  const earlier = notifs.filter((n) => n.is_read !== false)

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Activity</Text>
      </View>

      <FlatList
        data={notifs}
        keyExtractor={(n) => n.id}
        renderItem={({ item }) => <NotifRow notif={item} />}
        ListHeaderComponent={
          newNotifs.length > 0 ? (
            <Text style={styles.sectionLabel}>NEW</Text>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No activity yet</Text>
            <Text style={styles.emptyText}>When people interact with your posts, you'll see it here.</Text>
          </View>
        }
        contentContainerStyle={notifs.length === 0 && styles.emptyContainer}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: colors.borderSubtle,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.textStrong, letterSpacing: -0.5 },
  sectionLabel: {
    fontSize: 11, fontWeight: '700', color: colors.textMuted,
    letterSpacing: 1, textTransform: 'uppercase',
    paddingHorizontal: 16, paddingTop: 16, paddingBottom: 6,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.borderSubtle,
  },
  rowUnread: { backgroundColor: colors.brandSoft },
  iconWrap: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surfaceSunken,
    alignItems: 'center', justifyContent: 'center',
  },
  iconText: { fontSize: 17 },
  content: { flex: 1 },
  text: { fontSize: 14, color: colors.textBody, lineHeight: 19 },
  time: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.brand },
  empty: { alignItems: 'center', paddingHorizontal: 40, paddingTop: 60 },
  emptyContainer: { flex: 1 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.textStrong, marginBottom: 8 },
  emptyText: { fontSize: 14, color: colors.textSubtle, textAlign: 'center', lineHeight: 20 },
})
