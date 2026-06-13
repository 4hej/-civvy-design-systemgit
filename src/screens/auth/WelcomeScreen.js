import React from 'react'
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, SafeAreaView } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { colors, typography, radius } from '../../theme'

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#C84B31', '#8B3A8F', '#1C1A18']}
        start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.safe}>
        <View style={styles.top}>
          <Text style={styles.wordmark}>civvy</Text>
          <Text style={styles.tagline}>Civic life, together.</Text>
        </View>

        <View style={styles.bottom}>
          <Text style={styles.headline}>Your community.{'\n'}Your impact.</Text>
          <Text style={styles.sub}>
            Connect with local organizers, track civic issues, and take action on what matters where you live.
          </Text>

          <TouchableOpacity style={styles.btnPrimary} onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.btnPrimaryText}>Create account</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSecondary} onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.btnSecondaryText}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 28 },
  top: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  wordmark: {
    fontSize: 52, fontWeight: '900', color: '#fff',
    letterSpacing: -2, fontStyle: 'italic',
  },
  tagline: { color: 'rgba(255,255,255,0.6)', fontSize: 16, marginTop: 4, letterSpacing: 0.5 },
  bottom: { paddingBottom: 48 },
  headline: {
    fontSize: 36, fontWeight: '800', color: '#fff',
    lineHeight: 42, letterSpacing: -1, marginBottom: 14,
  },
  sub: { color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 24, marginBottom: 32 },
  btnPrimary: {
    backgroundColor: '#fff', borderRadius: radius.full,
    paddingVertical: 16, alignItems: 'center', marginBottom: 12,
  },
  btnPrimaryText: { color: colors.brand, fontWeight: '700', fontSize: 16 },
  btnSecondary: {
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.4)',
    borderRadius: radius.full, paddingVertical: 16, alignItems: 'center',
  },
  btnSecondaryText: { color: '#fff', fontWeight: '600', fontSize: 16 },
})
