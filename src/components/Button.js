import React from 'react'
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { colors, radius, typography } from '../theme'

export default function Button({ children, onPress, variant = 'primary', pill, fullWidth, size = 'md', disabled }) {
  const isGradient = variant === 'gradient'
  const isSecondary = variant === 'secondary'
  const isOutline = variant === 'outline'

  const containerStyle = [
    styles.base,
    size === 'sm' && styles.sm,
    size === 'lg' && styles.lg,
    pill && styles.pill,
    fullWidth && styles.fullWidth,
    isSecondary && styles.secondary,
    isOutline && styles.outline,
    !isGradient && !isSecondary && !isOutline && styles.primary,
    disabled && styles.disabled,
  ]

  const textStyle = [
    styles.label,
    size === 'sm' && styles.labelSm,
    isSecondary && styles.labelSecondary,
    isOutline && styles.labelOutline,
    !isSecondary && !isOutline && styles.labelPrimary,
  ]

  const content = <Text style={textStyle}>{children}</Text>

  if (isGradient) {
    return (
      <TouchableOpacity onPress={onPress} disabled={disabled} style={fullWidth && styles.fullWidth}>
        <LinearGradient
          colors={['#C84B31', '#8B3A8F']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={[styles.base, size === 'sm' && styles.sm, size === 'lg' && styles.lg, pill && styles.pill, fullWidth && styles.fullWidth]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    )
  }

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} style={containerStyle}>
      {content}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  sm: { paddingHorizontal: 14, paddingVertical: 8 },
  lg: { paddingHorizontal: 28, paddingVertical: 16 },
  pill: { borderRadius: radius.full },
  fullWidth: { width: '100%' },
  primary: { backgroundColor: colors.brand },
  secondary: { backgroundColor: colors.surfaceSunken, borderWidth: 1, borderColor: colors.borderSubtle },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.brand },
  disabled: { opacity: 0.5 },
  label: { ...typography.label, fontWeight: '600' },
  labelSm: { fontSize: 13 },
  labelPrimary: { color: colors.white },
  labelSecondary: { color: colors.textStrong },
  labelOutline: { color: colors.brand },
})
