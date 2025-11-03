import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Clipboard, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Importar dados
const promptsData = require('@/data/prompts.json');
const languagesData = require('@/data/languages.json');
const objectivesData = require('@/data/objectives.json');

export default function GuideScreen() {
  const { language, objective } = useLocalSearchParams<{ language: string; objective: string }>();
  const [expandedPrompts, setExpandedPrompts] = useState<Set<string>>(new Set());
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Encontrar dados da linguagem e objetivo selecionados
  const selectedLanguage = languagesData.languages?.find((l: any) => l.id === language);
  const selectedObjective = objectivesData.objectives?.find((o: any) => o.id === objective);

  // Carregar prompts dinamicamente baseado na linguagem e objetivo
  let relevantPrompts: any[] = [];
  try {
    // Mapeamento de caminhos para os arquivos de prompts
    const promptsMap: Record<string, any> = {
      // React
      'react/landing-page': require('@/data/prompts/react/landing-page.json'),
      'react/ecommerce': require('@/data/prompts/react/ecommerce.json'),
      'react/dashboard': require('@/data/prompts/react/dashboard.json'),
      'react/blog': require('@/data/prompts/react/blog.json'),
      'react/portfolio': require('@/data/prompts/react/portfolio.json'),
      'react/saas': require('@/data/prompts/react/saas.json'),
      'react/mobile': require('@/data/prompts/react/mobile.json'),

      // Vue
      'vue/landing-page': require('@/data/prompts/vue/landing-page.json'),
      'vue/ecommerce': require('@/data/prompts/vue/ecommerce.json'),
      'vue/dashboard': require('@/data/prompts/vue/dashboard.json'),
      'vue/blog': require('@/data/prompts/vue/blog.json'),
      'vue/portfolio': require('@/data/prompts/vue/portfolio.json'),
      'vue/saas': require('@/data/prompts/vue/saas.json'),
      'vue/mobile': require('@/data/prompts/vue/mobile.json'),

      // HTML
      'html/landing-page': require('@/data/prompts/html/landing-page.json'),
      'html/ecommerce': require('@/data/prompts/html/ecommerce.json'),
      'html/dashboard': require('@/data/prompts/html/dashboard.json'),
      'html/blog': require('@/data/prompts/html/blog.json'),
      'html/portfolio': require('@/data/prompts/html/portfolio.json'),
      'html/saas': require('@/data/prompts/html/saas.json'),
      'html/mobile': require('@/data/prompts/html/mobile.json'),

      // Angular
      'angular/landing-page': require('@/data/prompts/angular/landing-page.json'),
      'angular/ecommerce': require('@/data/prompts/angular/ecommerce.json'),
      'angular/dashboard': require('@/data/prompts/angular/dashboard.json'),
      'angular/blog': require('@/data/prompts/angular/blog.json'),
      'angular/portfolio': require('@/data/prompts/angular/portfolio.json'),
      'angular/saas': require('@/data/prompts/angular/saas.json'),
      'angular/mobile': require('@/data/prompts/angular/mobile.json'),

      // Svelte
      'svelte/landing-page': require('@/data/prompts/svelte/landing-page.json'),
      'svelte/ecommerce': require('@/data/prompts/svelte/ecommerce.json'),
      'svelte/dashboard': require('@/data/prompts/svelte/dashboard.json'),
      'svelte/blog': require('@/data/prompts/svelte/blog.json'),
      'svelte/portfolio': require('@/data/prompts/svelte/portfolio.json'),
      'svelte/saas': require('@/data/prompts/svelte/saas.json'),
      'svelte/mobile': require('@/data/prompts/svelte/mobile.json'),

      // Next.js
      'nextjs/landing-page': require('@/data/prompts/nextjs/landing-page.json'),
      'nextjs/ecommerce': require('@/data/prompts/nextjs/ecommerce.json'),
      'nextjs/dashboard': require('@/data/prompts/nextjs/dashboard.json'),
      'nextjs/blog': require('@/data/prompts/nextjs/blog.json'),
      'nextjs/portfolio': require('@/data/prompts/nextjs/portfolio.json'),
      'nextjs/saas': require('@/data/prompts/nextjs/saas.json'),
      'nextjs/mobile': require('@/data/prompts/nextjs/mobile.json'),
    };

    const promptsKey = `${language}/${objective}`;
    const promptsData = promptsMap[promptsKey];
    if (promptsData && promptsData.prompts) {
      relevantPrompts = promptsData.prompts;
    } else {
      throw new Error(`Prompts not found for ${promptsKey}`);
    }
  } catch (error) {
    // Fallback para o arquivo único se não encontrar o específico
    console.warn(`Prompts not found for ${language}/${objective}, using fallback`);
    const fallbackPrompts = require('@/data/prompts.json');
    relevantPrompts = fallbackPrompts.prompts?.filter((p: any) => p.language === language) || [];
  }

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

  const handleViewDocs = (topicId: string) => {
    router.push(`/docs/${topicId}`);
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
                  onPress={() => handleViewDocs('getting-started')}
                >
                  <Ionicons name="book" size={18} color="#3b82f6" style={{ marginRight: 8 }} />
                  <ThemedText style={{ color: '#3b82f6', fontSize: 14, fontWeight: '600' }}>
                    Ver Docs
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </ThemedView>
          )}
        </ThemedView>
      </ThemedView>
    );
  };

  if (!selectedLanguage || !selectedObjective) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Configuração não encontrada</ThemedText>
        <TouchableOpacity
          style={{
            backgroundColor: Colors.interactive.primary,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
            marginTop: 16,
          }}
          onPress={() => router.back()}
        >
          <ThemedText style={{ color: Colors.text.primary, fontWeight: '500' }}>
            Voltar ao Dashboard
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `Guia ${selectedLanguage?.name}`, headerBackTitle: 'Voltar' }} />

      <ThemedView style={styles.container}>
        {/* Enhanced Header with Gradient */}
        <ThemedView style={styles.header}>
          <ThemedView style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: 'rgba(59, 130, 246, 0.3)',
            borderRadius: 12,
            shadowColor: '#3b82f6',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 4,
          }}>
            <ThemedView style={{
              backgroundColor: Colors.interactive.primary,
              borderRadius: 10,
              padding: 10,
              marginRight: 12,
              shadowColor: Colors.interactive.primary,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 4,
              elevation: 3,
            }}>
              <ThemedText style={{ fontSize: 20 }}>{selectedLanguage?.icon}</ThemedText>
            </ThemedView>
            <ThemedView style={{ flex: 1 }}>
              <ThemedText style={{ color: Colors.text.primary, fontSize: 18, fontWeight: '700' }}>
                Guia {selectedLanguage?.name}
              </ThemedText>
              <ThemedText style={{ color: Colors.text.secondary, fontSize: 12, marginTop: 2 }}>
                {selectedObjective?.name} • {relevantPrompts?.length || 0} prompts disponíveis
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {relevantPrompts && relevantPrompts.length > 0 ? (
            relevantPrompts.map(renderPromptCard)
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
                Nenhum prompt específico encontrado para esta combinação.
                Verifique a documentação geral do Tailwind CSS.
              </ThemedText>
            </ThemedView>
          )}

          {/* Ações Rápidas */}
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

            <ThemedView style={{ gap: 12 }}>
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
                onPress={() => router.push('/tabs')}
              >
                <Ionicons name="book" size={20} color={Colors.text.primary} style={{ marginRight: 12 }} />
                <ThemedView style={{ flex: 1, backgroundColor: Colors.interactive.primary }}>
                  <ThemedText style={{ color: Colors.text.primary, fontSize: 16, fontWeight: '600' }}>
                    Documentação Completa
                  </ThemedText>
                  <ThemedText style={{ color: Colors.text.primary, fontSize: 12, opacity: 0.9, marginTop: 2 }}>
                    Acesse todos os tópicos do Tailwind CSS
                  </ThemedText>
                </ThemedView>
                <Ionicons name="chevron-forward" size={20} color={Colors.text.primary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  paddingHorizontal: 20,
                  paddingVertical: 16,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: 'rgba(59, 130, 246, 0.4)',
                  shadowColor: '#3b82f6',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                  elevation: 3,
                }}
                onPress={() => router.push('/tabs/explore')}
              >
                <Ionicons name="bulb" size={20} color="#3b82f6" style={{ marginRight: 12 }} />
                <ThemedView style={{ flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.8)' }}>
                  <ThemedText style={{ color: '#3b82f6', fontSize: 16, fontWeight: '600' }}>
                    Explorar Exemplos
                  </ThemedText>
                  <ThemedText style={{ color: '#60a5fa', fontSize: 12, marginTop: 2 }}>
                    Veja aplicações práticas do Tailwind
                  </ThemedText>
                </ThemedView>
                <Ionicons name="chevron-forward" size={20} color="#3b82f6" />
              </TouchableOpacity>
            </ThemedView>
          </ThemedView>
        </ScrollView>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
  },
});