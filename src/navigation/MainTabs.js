import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native'
import FeedScreen from '../screens/FeedScreen'
import ExploreScreen from '../screens/ExploreScreen'
import ActivityScreen from '../screens/ActivityScreen'
import ProfileScreen from '../screens/ProfileScreen'
import { colors } from '../theme'

const Tab = createBottomTabNavigator()

const ICONS = {
  Feed:     { default: '🏠', active: '🏠' },
  Explore:  { default: '🔍', active: '🔍' },
  Compose:  { default: '➕', active: '➕' },
  Alerts:   { default: '🔔', active: '🔔' },
  Profile:  { default: '👤', active: '👤' },
}

function TabBarIcon({ name, focused }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>
        {ICONS[name]?.default || '●'}
      </Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{name}</Text>
    </View>
  )
}

export default function MainTabs({ onCompose }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen name="Feed" component={FeedScreen}
        options={{ tabBarIcon: ({ focused }) => <TabBarIcon name="Feed" focused={focused} /> }} />
      <Tab.Screen name="Explore" component={ExploreScreen}
        options={{ tabBarIcon: ({ focused }) => <TabBarIcon name="Explore" focused={focused} /> }} />
      <Tab.Screen name="Compose" component={FeedScreen}
        options={{
          tabBarIcon: () => (
            <View style={styles.composeBtn}>
              <Text style={styles.composePlus}>+</Text>
            </View>
          ),
          tabBarButton: (props) => (
            <TouchableOpacity {...props} onPress={onCompose} />
          ),
        }}
      />
      <Tab.Screen name="Alerts" component={ActivityScreen}
        options={{ tabBarIcon: ({ focused }) => <TabBarIcon name="Alerts" focused={focused} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen}
        options={{ tabBarIcon: ({ focused }) => <TabBarIcon name="Profile" focused={focused} /> }} />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.borderSubtle,
    height: 72, paddingBottom: 12, paddingTop: 8,
  },
  tabIcon: { alignItems: 'center', gap: 3 },
  tabEmoji: { fontSize: 22, opacity: 0.45 },
  tabEmojiActive: { opacity: 1 },
  tabLabel: { fontSize: 10, color: colors.textMuted, fontWeight: '500' },
  tabLabelActive: { color: colors.brand, fontWeight: '700' },
  composeBtn: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  composePlus: { color: '#fff', fontSize: 28, fontWeight: '300', lineHeight: 32 },
})
