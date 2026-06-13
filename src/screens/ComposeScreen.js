import React, { useState } from 'react'
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, KeyboardAvoidingView, Platform, ScrollView,
  Image, Alert, ActivityIndicator,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { supabase } from '../lib/supabase'
import { colors, radius } from '../theme'

const CATEGORIES = [
  { id: 'community', label: 'Community', emoji: '🏘️' },
  { id: 'democracy', label: 'Democracy', emoji: '🗳️' },
  { id: 'environment', label: 'Environment', emoji: '🌿' },
  { id: 'justice', label: 'Justice', emoji: '⚖️' },
  { id: 'economy', label: 'Economy', emoji: '💼' },
]

export default function ComposeScreen({ navigation }) {
  const [title, setTitle] = useState('')
  const [caption, setCaption] = useState('')
  const [category, setCategory] = useState('community')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })
    if (!result.canceled) setImage(result.assets[0].uri)
  }

  async function handlePost() {
    if (!caption.trim()) {
      Alert.alert('Add a caption', 'Tell your community what this is about.')
      return
    }
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not signed in')

      let imageUrl = null
      if (image) {
        const ext = image.split('.').pop()
        const fileName = `${user.id}/${Date.now()}.${ext}`
        const response = await fetch(image)
        const blob = await response.blob()
        const { error: uploadError } = await supabase.storage
          .from('post-images')
          .upload(fileName, blob, { contentType: `image/${ext}` })
        if (!uploadError) {
          const { data: urlData } = supabase.storage.from('post-images').getPublicUrl(fileName)
          imageUrl = urlData.publicUrl
        }
      }

      const { error } = await supabase.from('posts').insert({
        user_id: user.id,
        title: title.trim() || null,
        caption: caption.trim(),
        category,
        image_url: imageUrl,
      })

      if (error) throw error
      Alert.alert('Posted!', 'Your post is live.', [{ text: 'OK', onPress: () => navigation.goBack() }])
    } catch (e) {
      Alert.alert('Error', e.message)
    }
    setLoading(false)
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New post</Text>
          <TouchableOpacity
            style={[styles.postBtn, loading && { opacity: 0.6 }]}
            onPress={handlePost}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator size="small" color="#fff" />
              : <Text style={styles.postBtnText}>Post</Text>}
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <TextInput
            style={styles.titleInput}
            placeholder="Add a title (optional)"
            placeholderTextColor={colors.textMuted}
            value={title}
            onChangeText={setTitle}
            maxLength={120}
          />

          <TextInput
            style={styles.captionInput}
            placeholder="What's happening in your community?"
            placeholderTextColor={colors.textMuted}
            value={caption}
            onChangeText={setCaption}
            multiline
            maxLength={600}
            textAlignVertical="top"
          />

          {image && (
            <View style={styles.imagePreviewWrap}>
              <Image source={{ uri: image }} style={styles.imagePreview} resizeMode="cover" />
              <TouchableOpacity style={styles.removeImg} onPress={() => setImage(null)}>
                <Text style={styles.removeImgText}>✕</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.addPhotoBtn} onPress={pickImage}>
            <Text style={styles.addPhotoIcon}>📷</Text>
            <Text style={styles.addPhotoText}>{image ? 'Change photo' : 'Add photo'}</Text>
          </TouchableOpacity>

          <Text style={styles.sectionLabel}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.id}
                style={[styles.catChip, category === c.id && styles.catChipActive]}
                onPress={() => setCategory(c.id)}
              >
                <Text style={styles.catEmoji}>{c.emoji}</Text>
                <Text style={[styles.catLabel, category === c.id && styles.catLabelActive]}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.row}>
            <Text style={styles.rowIcon}>📍</Text>
            <Text style={styles.rowText}>Add location</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.row}>
            <Text style={styles.rowIcon}>🏷️</Text>
            <Text style={styles.rowText}>Tag organizations</Text>
            <Text style={styles.rowChevron}>›</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: colors.borderSubtle,
  },
  cancel: { fontSize: 16, color: colors.textSubtle, fontWeight: '500' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.textStrong },
  postBtn: {
    backgroundColor: colors.brand, borderRadius: radius.full,
    paddingHorizontal: 18, paddingVertical: 8,
  },
  postBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  scroll: { padding: 16, gap: 16 },
  titleInput: {
    fontSize: 20, fontWeight: '700', color: colors.textStrong,
    borderBottomWidth: 1, borderBottomColor: colors.borderSubtle, paddingBottom: 10,
  },
  captionInput: {
    fontSize: 16, color: colors.textBody, lineHeight: 24,
    minHeight: 120, borderBottomWidth: 1, borderBottomColor: colors.borderSubtle, paddingBottom: 10,
  },
  imagePreviewWrap: { position: 'relative', borderRadius: radius.md, overflow: 'hidden' },
  imagePreview: { width: '100%', aspectRatio: 1, borderRadius: radius.md },
  removeImg: {
    position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.5)',
    width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  removeImgText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  addPhotoBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    padding: 14, backgroundColor: colors.surfaceSunken,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderSubtle, borderStyle: 'dashed',
  },
  addPhotoIcon: { fontSize: 20 },
  addPhotoText: { fontSize: 15, color: colors.textSubtle, fontWeight: '500' },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: colors.textMuted, letterSpacing: 0.5, textTransform: 'uppercase' },
  catRow: { marginTop: -4 },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.full,
    backgroundColor: colors.surfaceSunken, marginRight: 8, borderWidth: 1, borderColor: colors.borderSubtle,
  },
  catChipActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  catEmoji: { fontSize: 15 },
  catLabel: { fontSize: 13, fontWeight: '600', color: colors.textSubtle },
  catLabelActive: { color: colors.white },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14, backgroundColor: colors.white, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.borderSubtle,
  },
  rowIcon: { fontSize: 18 },
  rowText: { flex: 1, fontSize: 15, color: colors.textBody, fontWeight: '500' },
  rowChevron: { fontSize: 20, color: colors.textMuted },
})
