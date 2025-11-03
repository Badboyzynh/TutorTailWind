import { Ionicons } from '@expo/vector-icons';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { GlobalSidebar } from '@/components/global-sidebar';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const CustomHeader = ({ title, showBack = true }: { title: string; showBack?: boolean }) => (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {showBack && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#3b82f6" />
          </TouchableOpacity>
        )}

        <View style={styles.headerCenter}>
          <Ionicons name="logo-react" size={24} color="#3b82f6" style={{ marginRight: 8 }} />
          <ThemedText style={styles.headerTitle}>
            {title}
          </ThemedText>
        </View>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setSidebarVisible(true)}
        >
          <Ionicons name="menu" size={24} color="#3b82f6" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ThemeProvider value={{
      ...DarkTheme,
      colors: {
        ...DarkTheme.colors,
        background: Colors.background.primary,
        card: Colors.background.card,
        text: Colors.text.primary,
        border: Colors.interactive.border,
        primary: Colors.interactive.primary,
      },
    }}>
      <View style={{ flex: 1 }}>
        <GlobalSidebar isVisible={sidebarVisible} onClose={() => setSidebarVisible(false)} />

        <View style={{ flex: 1 }}>
          <Stack>
            <Stack.Screen name="welcome" options={{ headerShown: false }} />
            <Stack.Screen
              name="dashboard"
              options={{
                header: () => <CustomHeader title="TutorTailWind" showBack={false} />,
              }}
            />
            <Stack.Screen
              name="guide/[language]/[objective]"
              options={{
                header: () => <CustomHeader title="Custom Guide" />,
              }}
            />
            <Stack.Screen name="tabs" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
            <Stack.Screen
              name="docs/[id]"
              options={{
                header: () => <CustomHeader title="Documentation" />,
              }}
            />
          </Stack>

        </View>

        {/* BottomNavigation será condicional por tela */}
      </View>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50, // Account for status bar
  },
  backButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
  },
  menuButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
});
