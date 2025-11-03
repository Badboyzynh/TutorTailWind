import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import { GlobalFooter } from '@/components/global-footer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Importar dados da documentação
const tailwindData = require('@/data/tailwind-docs.json');

export default function HomeScreen() {
  const renderTopic = ({ item }: { item: { id: string; title: string; description: string } }) => (
    <TouchableOpacity
      style={{
        borderRadius: 8,
        marginBottom: 12,
        backgroundColor: Colors.background.card,
        borderWidth: 1,
        borderColor: Colors.interactive.border,
        shadowColor: Colors.interactive.border,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => {
        // Navegação manual para evitar erro de tipo
        // @ts-ignore
        require('expo-router').router.push(`/docs/${item.id}`);
      }}
    >
      <ThemedView style={{ padding: 16 }}>
        <ThemedText style={{ marginBottom: 4, fontSize: 18, fontWeight: '600', color: Colors.text.primary }}>
          {item.title}
        </ThemedText>
        <ThemedText style={{ fontSize: 14, opacity: 0.8, lineHeight: 20, color: Colors.text.secondary }}>
          {item.description}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Documentação Tailwind CSS
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Aprenda os fundamentos do Tailwind CSS
        </ThemedText>
      </ThemedView>

      <FlatList
        data={tailwindData.topics}
        renderItem={renderTopic}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <GlobalFooter />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  headerTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  headerSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  listContainer: {
    paddingBottom: 100,
  },
  topicItem: {
    borderRadius: 8,
    marginBottom: 12,
  },
  topicContent: {
    padding: 16,
  },
  topicTitle: {
    marginBottom: 4,
    fontSize: 18,
    fontWeight: '600',
  },
  topicDescription: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
});
