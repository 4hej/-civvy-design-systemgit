import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'
import { colors, radius } from '../theme'

const SIZES = { xs: 28, sm: 36, md: 44, lg: 56, xl: 72 }
const FONT = { xs: 11, sm: 13, md: 16, lg: 20, xl: 26 }

function initials(name = '') {
  return name.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('')
}

function seedColor(name = '') {
  const palette = ['#C84B31', '#2563EB', '#059669', '#7C3AED', '#D97706']
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % palette.length
  return palette[Math.abs(h)]
}

export default function Avatar({ name = '', uri, size = 'md', ring }) {
  const px = SIZES[size] || SIZES.md
  const fs = FONT[size] || FONT.md
  const ringColor = ring === 'brand' ? colors.brand : 'transparent'
  const ringWidth = ring ? 2 : 0

  return (
    <View style={[
      styles.ring,
      { width: px + ringWidth * 3, height: px + ringWidth * 3, borderRadius: (px + ringWidth * 3) / 2, borderColor: ringColor, borderWidth: ringWidth },
    ]}>
      <View style={[styles.circle, { width: px, height: px, borderRadius: px / 2, backgroundColor: seedColor(name) }]}>
        {uri
          ? <Image source={{ uri }} style={{ width: px, height: px, borderRadius: px / 2 }} />
          : <Text style={[styles.initials, { fontSize: fs }]}>{initials(name)}</Text>
        }
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  ring: { alignItems: 'center', justifyContent: 'center' },
  circle: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  initials: { color: '#fff', fontWeight: '700' },
})
