import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

interface GlobalSidebarProps {
  isVisible: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    id: 'home',
    title: 'Início',
    icon: 'home',
    route: '/welcome',
  },
  {
    id: 'dashboard',
    title: 'Configuração',
    icon: 'settings',
    route: '/dashboard',
  },
  {
    id: 'docs',
    title: 'Documentação',
    icon: 'book',
    route: '/tabs',
  },
  {
    id: 'prompts',
    title: 'Prompts',
    icon: 'bulb',
    route: '/tabs/explore',
  },
  {
    id: 'guide',
    title: 'Guia Personalizado',
    icon: 'compass',
    route: '/dashboard',
  },
];

const quickTopics = [
  { id: 'installation', title: 'Instalação', icon: 'download' },
  { id: 'utility-first', title: 'Utility-First', icon: 'construct' },
  { id: 'responsive-design', title: 'Responsivo', icon: 'phone-portrait' },
  { id: 'dark-mode', title: 'Modo Escuro', icon: 'moon' },
  { id: 'layout', title: 'Layout', icon: 'grid' },
  { id: 'typography', title: 'Tipografia', icon: 'text' },
];

export function GlobalSidebar({ isVisible, onClose }: GlobalSidebarProps) {
  const router = useRouter();

  const handleNavigation = (route: string) => {
    onClose();
    router.push(route as any);
  };

  const handleTopicNavigation = (topicId: string) => {
    onClose();
    router.push(`/docs/${topicId}` as any);
  };

  if (!isVisible) return null;

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

      <View style={styles.sidebar}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="logo-react" size={28} color="#3b82f6" />
            <ThemedText style={styles.headerTitle}>TutorTailWind</ThemedText>
          </View>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={24} color="#60a5fa" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Main Navigation */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Navigation</ThemedText>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => handleNavigation(item.route)}
              >
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon as any} size={20} color="#3b82f6" />
                </View>
                <ThemedText style={styles.menuText}>{item.title}</ThemedText>
                <Ionicons name="chevron-forward" size={16} color="#60a5fa" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Quick Topics */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Quick Topics</ThemedText>
            <View style={styles.topicsGrid}>
              {quickTopics.map((topic) => (
                <TouchableOpacity
                  key={topic.id}
                  style={styles.topicItem}
                  onPress={() => handleTopicNavigation(topic.id)}
                >
                  <Ionicons name={topic.icon as any} size={18} color="#3b82f6" />
                  <ThemedText style={styles.topicText}>{topic.title}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Aprenda Tailwind CSS com orientação alimentada por IA
            </ThemedText>
            <View style={styles.footerStats}>
              <ThemedText style={styles.statsText}>294 Prompts • 24 Tópicos</ThemedText>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: '80%',
    maxWidth: 300,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderRightWidth: 1,
    borderRightColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.3)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
    marginLeft: 8,
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#60a5fa',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 4,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text.primary,
    fontWeight: '500',
  },
  topicsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  topicText: {
    fontSize: 12,
    color: '#60a5fa',
    fontWeight: '500',
    marginLeft: 6,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(59, 130, 246, 0.2)',
  },
  footerText: {
    fontSize: 12,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 8,
  },
  footerStats: {
    alignItems: 'center',
  },
  statsText: {
    fontSize: 10,
    color: '#3b82f6',
    fontWeight: '600',
  },
});