import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

interface BottomNavigationProps {
  currentRoute?: string;
}

export function BottomNavigation({ currentRoute }: BottomNavigationProps) {
  const router = useRouter();

  const navItems = [
    {
      id: 'home',
      icon: 'home',
      label: 'Início',
      route: '/welcome',
    },
    {
      id: 'docs',
      icon: 'book',
      label: 'Docs',
      route: '/tabs',
    },
    {
      id: 'prompts',
      icon: 'bulb',
      label: 'Prompts',
      route: '/tabs/explore',
    },
    {
      id: 'setup',
      icon: 'settings',
      label: 'Config',
      route: '/dashboard',
    },
  ];

  const handleNavigation = (route: string) => {
    router.push(route as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.navContainer}>
        {navItems.map((item) => {
          const isActive = currentRoute?.includes(item.route);
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.navItem, isActive && styles.navItemActive]}
              onPress={() => handleNavigation(item.route)}
              activeOpacity={0.7}
            >
              <View style={[styles.navIcon, isActive && styles.navIconActive]}>
                <Ionicons
                  name={isActive ? item.icon : `${item.icon}-outline` as any}
                  size={20}
                  color={isActive ? Colors.text.primary : '#60a5fa'}
                />
              </View>
              <ThemedText style={[styles.navLabel, isActive && styles.navLabelActive]}>
                {item.label}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    paddingBottom: 20, // Espaço para safe area
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    minWidth: 60,
  },
  navItemActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  navIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  navIconActive: {
    backgroundColor: '#3b82f6',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  navLabel: {
    fontSize: 11,
    color: '#60a5fa',
    fontWeight: '500',
  },
  navLabelActive: {
    color: Colors.text.primary,
    fontWeight: '600',
  },
});