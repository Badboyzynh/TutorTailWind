import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Clipboard, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { BottomNavigation } from '@/components/bottom-navigation';
import { GlobalFooter } from '@/components/global-footer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Importar dados dos prompts
const promptsData = require('@/data/prompts.json');

export default function PromptsScreen() {
  const [expandedPrompts, setExpandedPrompts] = useState<Set<string>>(new Set());
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const togglePromptExpansion = (promptId: string) => {
    const newExpanded = new Set(expandedPrompts);
    if (newExpanded.has(promptId)) {
      newExpanded.delete(promptId);
    } else {
      newExpanded.add(promptId);
    }
    setExpandedPrompts(newExpanded);
  };

  const handleCopyPrompt = async (promptId: string, content: string) => {
    try {
      await Clipboard.setString(content);
      setCopiedPromptId(promptId);
      setTimeout(() => setCopiedPromptId(null), 2000);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível copiar o prompt');
    }
  };


  const renderPromptCard = (prompt: any) => {
    if (!prompt) return null;
    const isExpanded = expandedPrompts.has(prompt.id);

    return (
      <ThemedView
        key={prompt.id}
        style={{
          marginBottom: 16,
          borderRadius: 20,
          overflow: 'hidden',
          shadowColor: Colors.interactive.primary,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        {/* Gradient Background */}
        <ThemedView style={{
          borderWidth: 2,
          borderColor: isExpanded ? Colors.interactive.primary : 'rgba(59, 130, 246, 0.3)',
          borderRadius: 20,
        }}>
          <TouchableOpacity
            style={{
              padding: 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
            onPress={() => togglePromptExpansion(prompt.id)}
          >
            <ThemedView style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <ThemedView style={{
                backgroundColor: isExpanded ? '#3b82f6' : Colors.interactive.primary,
                borderRadius: 12,
                padding: 10,
                marginRight: 16,
                shadowColor: isExpanded ? '#3b82f6' : Colors.interactive.primary,
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.4,
                shadowRadius: 6,
                elevation: 5,
              }}>
                <Ionicons name="bulb" size={22} color={Colors.text.primary} />
              </ThemedView>
              <ThemedView style={{ flex: 1 }}>
                <ThemedText style={{
                  fontSize: 17,
                  fontWeight: '700',
                  color: isExpanded ? '#3b82f6' : Colors.text.primary
                }}>
                  {prompt.title}
                </ThemedText>
                <ThemedText style={{
                  fontSize: 13,
                  color: isExpanded ? '#60a5fa' : Colors.text.secondary,
                  lineHeight: 18,
                  marginTop: 4
                }}>
                  {prompt.description}
                </ThemedText>
                <ThemedText style={{
                  fontSize: 11,
                  color: '#10b981',
                  fontWeight: '600',
                  marginTop: 4
                }}>
                  {prompt.language?.toUpperCase()}
                </ThemedText>
              </ThemedView>
            </ThemedView>

            <ThemedView style={{
              backgroundColor: isExpanded ? 'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.1)',
              borderRadius: 20,
              padding: 8,
              borderWidth: 1,
              borderColor: isExpanded ? '#3b82f6' : 'rgba(255, 255, 255, 0.2)',
            }}>
              <Ionicons
                name={isExpanded ? "chevron-up" : "chevron-down"}
                size={20}
                color={isExpanded ? '#3b82f6' : Colors.interactive.primary}
              />
            </ThemedView>
          </TouchableOpacity>

          {isExpanded && (
            <ThemedView style={{
              paddingHorizontal: 20,
              paddingBottom: 20,
              borderTopWidth: 1,
              borderTopColor: 'rgba(59, 130, 246, 0.3)',
              marginTop: 16,
              paddingTop: 16
            }}>
              <ThemedView style={{
                borderRadius: 12,
                padding: 16,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: 'rgba(59, 130, 246, 0.4)',
                shadowColor: '#3b82f6',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 6,
                elevation: 4,
              }}>
                <ThemedText style={{
                  fontSize: 14,
                  color: Colors.text.secondary,
                  lineHeight: 22,
                  fontFamily: 'monospace'
                }}>
                  {prompt.content}
                </ThemedText>
              </ThemedView>

              <ThemedView style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: copiedPromptId === prompt.id ? '#10b981' : '#3b82f6',
                    paddingHorizontal: 18,
                    paddingVertical: 12,
                    borderRadius: 12,
                    flex: 1,
                    justifyContent: 'center',
                    shadowColor: copiedPromptId === prompt.id ? '#10b981' : '#3b82f6',
                    shadowOffset: { width: 0, height: 3 },
                    shadowOpacity: 0.4,
                    shadowRadius: 8,
                    elevation: 6,
                    borderWidth: 1,
                    borderColor: copiedPromptId === prompt.id ? '#34d399' : '#60a5fa',
                  }}
                  onPress={() => handleCopyPrompt(prompt.id, prompt.content)}
                >
                  <Ionicons
                    name={copiedPromptId === prompt.id ? "checkmark-circle" : "copy"}
                    size={18}
                    color={Colors.text.primary}
                    style={{ marginRight: 8 }}
                  />
                  <ThemedText style={{ color: Colors.text.primary, fontSize: 14, fontWeight: '600' }}>
                    {copiedPromptId === prompt.id ? 'Copiado!' : 'Copiar Prompt'}
                  </ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: 'rgba(15, 23, 42, 0.9)',
                    paddingHorizontal: 18,
                    paddingVertical: 12,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: 'rgba(59, 130, 246, 0.5)',
                    flex: 1,
                    justifyContent: 'center',
                    shadowColor: '#3b82f6',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 6,
                    elevation: 4,
                  }}
                  onPress={() => router.push('/dashboard')}
                >
                  <Ionicons name="compass" size={18} color="#3b82f6" style={{ marginRight: 8 }} />
                  <ThemedText style={{ color: '#3b82f6', fontSize: 14, fontWeight: '600' }}>
                    Configurar
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </ThemedView>
          )}
        </ThemedView>
      </ThemedView>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Prompts IA
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Coleções de prompts inteligentes para desenvolvimento com Tailwind CSS
        </ThemedText>
      </ThemedView>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {promptsData.prompts && promptsData.prompts.length > 0 ? (
          promptsData.prompts.map(renderPromptCard)
        ) : (
          <ThemedView style={{
            borderRadius: 16,
            padding: 24,
            alignItems: 'center',
            borderWidth: 2,
            borderColor: 'rgba(59, 130, 246, 0.3)',
            shadowColor: '#3b82f6',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 6,
          }}>
            <ThemedView style={{
              backgroundColor: 'rgba(59, 130, 246, 0.2)',
              borderRadius: 20,
              padding: 16,
              marginBottom: 16,
            }}>
              <Ionicons name="document-text-outline" size={48} color="#3b82f6" />
            </ThemedView>
            <ThemedText style={{ fontSize: 16, color: Colors.text.secondary, textAlign: 'center', fontWeight: '500' }}>
              Nenhum prompt encontrado.
              Verifique a configuração dos dados.
            </ThemedText>
          </ThemedView>
        )}

        {/* Quick Actions */}
        <ThemedView style={{
          borderRadius: 16,
          padding: 20,
          marginTop: 24,
          borderWidth: 1,
          borderColor: 'rgba(59, 130, 246, 0.3)',
        }}>
          <ThemedText style={{
            fontSize: 16,
            fontWeight: '700',
            color: Colors.text.primary,
            marginBottom: 16,
            textAlign: 'center'
          }}>
            Ações Rápidas
          </ThemedText>

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: Colors.interactive.primary,
              paddingHorizontal: 20,
              paddingVertical: 16,
              borderRadius: 12,
              shadowColor: Colors.interactive.primary,
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.3,
              shadowRadius: 6,
              elevation: 5,
              borderWidth: 1,
              borderColor: 'rgba(96, 165, 250, 0.5)',
            }}
            onPress={() => router.push('/dashboard')}
          >
            <Ionicons name="settings" size={20} color={Colors.text.primary} style={{ marginRight: 12 }} />
            <ThemedView style={{ flex: 1, backgroundColor: Colors.interactive.primary }}>
              <ThemedText style={{ color: Colors.text.primary, fontSize: 16, fontWeight: '600' }}>
                Configurar Setup
              </ThemedText>
              <ThemedText style={{ color: Colors.text.primary, fontSize: 12, opacity: 0.9, marginTop: 2 }}>
                Personalize seus guias personalizados
              </ThemedText>
            </ThemedView>
            <Ionicons name="chevron-forward" size={20} color={Colors.text.primary} />
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>

      <GlobalFooter />
      <BottomNavigation />
    </ThemedView>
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(59, 130, 246, 0.3)',
  },
  headerTitle: {
    marginBottom: 8,
    textAlign: 'center',
    color: '#3b82f6',
    fontSize: 24,
    fontWeight: '800',
  },
  headerSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
    color: '#60a5fa',
    fontSize: 14,
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 100,
  },
});
