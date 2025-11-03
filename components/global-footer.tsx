import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

export function GlobalFooter() {
  return (
    <View style={styles.footer}>
      <View style={styles.footerContent}>
        <ThemedText style={styles.footerText}>
          Desenvolvido por Igor França • 294 Prompts Disponíveis
        </ThemedText>
        <View style={styles.footerStats}>
          <View style={styles.statItem}>
            <Ionicons name="book" size={12} color="#3b82f6" />
            <ThemedText style={styles.statText}>24 Tópicos</ThemedText>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="code" size={12} color="#3b82f6" />
            <ThemedText style={styles.statText}>6 Linguagens</ThemedText>
          </View>
        </View>

        <TouchableOpacity
          style={styles.privacyButton}
          onPress={() => router.push('/privacy')}
        >
          <Ionicons name="shield-checkmark" size={12} color={Colors.text.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(59, 130, 246, 0.3)',
    paddingBottom: 20, // Espaço para safe area
  },
  footerContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    position: 'relative',
  },
  footerText: {
    fontSize: 10,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  footerStats: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 9,
    color: '#3b82f6',
    fontWeight: '600',
  },
  privacyButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
});