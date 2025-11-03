import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Importar dados da documentação
const tailwindData = require('@/data/tailwind-docs.json');

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Encontrar o tópico pelo ID
  const topic = tailwindData.topics.find((t: any) => t.id === id);

  if (!topic) {
    return (
      <ThemedView style={styles.container}>
        <ThemedView style={styles.errorContainer}>
          <Ionicons name="document-text-outline" size={64} color={Colors.text.secondary} style={{ marginBottom: 16 }} />
          <ThemedText style={styles.errorTitle}>Tópico Não Encontrado</ThemedText>
          <ThemedText style={styles.errorText}>
            O tópico de documentação solicitado não pôde ser encontrado.
          </ThemedText>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color={Colors.text.primary} style={{ marginRight: 8 }} />
            <ThemedText style={styles.backButtonText}>Voltar</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    );
  }

  return (
    <>
      <Stack.Screen options={{
        title: topic.title,
        headerBackTitle: 'Back'
      }} />

      <ThemedView style={styles.container}>
        {/* Enhanced Header */}
        <ThemedView style={styles.header}>
          <ThemedView style={{
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            borderWidth: 2,
            borderColor: 'rgba(59, 130, 246, 0.3)',
            shadowColor: '#3b82f6',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 6,
          }}>
            <ThemedView style={{ alignItems: 'center', marginBottom: 16 }}>
              <ThemedView style={{
                backgroundColor: Colors.interactive.primary,
                borderRadius: 12,
                padding: 12,
                shadowColor: Colors.interactive.primary,
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.4,
                shadowRadius: 6,
                elevation: 5,
              }}>
                <Ionicons name="book" size={28} color={Colors.text.primary} />
              </ThemedView>
            </ThemedView>
            <ThemedText style={styles.title}>
              {topic.title}
            </ThemedText>
            <ThemedText style={styles.description}>
              {topic.description}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Content */}
          <ThemedView style={styles.contentSection}>
            <ThemedText style={styles.contentText}>
              {topic.content}
            </ThemedText>
          </ThemedView>

          {/* Navigation Section */}
          <ThemedView style={styles.navigationSection}>
            <ThemedText style={styles.sectionTitle}>
              Explorar Mais Tópicos
            </ThemedText>

            <ThemedView style={styles.navigationGrid}>
              {tailwindData.topics
                .filter((t: any) => t.id !== id)
                .slice(0, 6)
                .map((relatedTopic: any) => (
                  <TouchableOpacity
                    key={relatedTopic.id}
                    style={styles.topicCard}
                    onPress={() => router.push(`/docs/${relatedTopic.id}`)}
                  >
                    <ThemedView style={styles.topicCardContent}>
                      <Ionicons name="document-text" size={20} color="#3b82f6" style={{ marginBottom: 8 }} />
                      <ThemedText style={styles.topicCardTitle}>
                        {relatedTopic.title}
                      </ThemedText>
                      <ThemedText style={styles.topicCardDescription} numberOfLines={2}>
                        {relatedTopic.description}
                      </ThemedText>
                    </ThemedView>
                  </TouchableOpacity>
                ))}
            </ThemedView>
          </ThemedView>

          {/* Quick Actions */}
          <ThemedView style={styles.quickActions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push('/tabs')}
            >
              <Ionicons name="home" size={20} color={Colors.text.primary} style={{ marginRight: 8 }} />
              <ThemedText style={styles.actionButtonText}>Voltar à Documentação</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => router.push('/tabs/explore')}
            >
              <Ionicons name="bulb" size={20} color="#3b82f6" style={{ marginRight: 8 }} />
              <ThemedText style={[styles.actionButtonText, { color: '#3b82f6' }]}>
                Explorar Exemplos
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ScrollView>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#3b82f6',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#60a5fa',
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.9,
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  contentSection: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.text.secondary,
    fontFamily: 'monospace',
  },
  navigationSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: 16,
    textAlign: 'center',
  },
  navigationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  topicCard: {
    width: '48%',
    backgroundColor: 'rgba(31, 41, 55, 0.8)',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topicCardContent: {
    padding: 16,
    alignItems: 'center',
  },
  topicCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: 4,
  },
  topicCardDescription: {
    fontSize: 12,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  quickActions: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.4)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.interactive.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    shadowColor: Colors.interactive.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  backButtonText: {
    color: Colors.text.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});