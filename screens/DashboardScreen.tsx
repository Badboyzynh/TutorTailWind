import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Alert, Modal, ScrollView, TouchableOpacity } from 'react-native';

import { GlobalFooter } from '@/components/global-footer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

// Importar dados
const languagesData = require('@/data/languages.json');
const objectivesData = require('@/data/objectives.json');

// Função para mapear ícones
const getIconName = (id: string): string => {
  const iconMap: Record<string, string> = {
    react: 'logo-react',
    vue: 'leaf',
    angular: 'logo-angular',
    html: 'code-slash',
    svelte: 'flame',
    'landing-page': 'rocket',
    ecommerce: 'bag',
    dashboard: 'bar-chart',
    blog: 'document-text',
    portfolio: 'person',
    saas: 'business',
  };
  return iconMap[id] || 'help-circle';
};

export default function DashboardScreen() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const objectivesRef = useRef<any>(null);

  const handleLanguageSelect = (languageId: string) => {
    const newSelection = languageId === selectedLanguage ? null : languageId;
    setSelectedLanguage(newSelection);

    if (newSelection) {
      setShowModal(true);
      // Scroll to objectives after modal closes
      setTimeout(() => {
        setShowModal(false);
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: 400, animated: true });
        }, 300);
      }, 1500);
    }
  };

  const handleObjectiveSelect = (objectiveId: string) => {
    setSelectedObjective(objectiveId === selectedObjective ? null : objectiveId);
  };

  const handleContinue = () => {
    if (!selectedLanguage || !selectedObjective) {
      Alert.alert('Seleção incompleta', 'Por favor, selecione uma linguagem e um objetivo.');
      return;
    }

    // Navegar para guia personalizado
    // @ts-ignore
    router.push(`/guide/${selectedLanguage}/${selectedObjective}`);
  };

  const renderLanguageItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        {
          height: 180,
          padding: 16,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: Colors.interactive.border,
          shadowColor: Colors.interactive.border,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          justifyContent: 'space-between',
        },
        selectedLanguage === item.id && {
          borderColor: Colors.interactive.primary,
          backgroundColor: Colors.background.primary,
        }
      ]}
      onPress={() => handleLanguageSelect(item.id)}
    >
      <ThemedView style={{ flex: 1 }}>
        <ThemedView style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <ThemedView style={{
            backgroundColor: Colors.background.card,
            borderRadius: 8,
            padding: 6,
            borderWidth: 1,
            borderColor: Colors.interactive.border,
            marginRight: 12,
          }}>
            <ThemedText style={{ fontSize: 18 }}>{item.icon}</ThemedText>
          </ThemedView>
          <ThemedText style={{ fontSize: 16, fontWeight: '600', color: Colors.text.primary, flex: 1 }}>{item.name}</ThemedText>
        </ThemedView>

        <ThemedText style={{ fontSize: 12, color: Colors.text.secondary, lineHeight: 16, marginBottom: 16 }}>{item.description}</ThemedText>
      </ThemedView>

      <ThemedView style={{ alignItems: 'flex-end' }}>
        <TouchableOpacity
          style={{
            padding: 8,
            backgroundColor: selectedLanguage === item.id ? Colors.interactive.primary : Colors.background.card,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: selectedLanguage === item.id ? Colors.interactive.primary : Colors.interactive.border,
            shadowColor: Colors.interactive.border,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 2,
          }}
          onPress={() => handleLanguageSelect(item.id)}
        >
          <Ionicons
            name={selectedLanguage === item.id ? "checkmark" : "add"}
            size={20}
            color={selectedLanguage === item.id ? Colors.text.primary : Colors.interactive.primary}
          />
        </TouchableOpacity>
      </ThemedView>
    </TouchableOpacity>
  );

  const renderObjectiveItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        {
          padding: 16,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: Colors.interactive.border,
          shadowColor: Colors.interactive.border,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          justifyContent: 'space-between',
          backgroundColor: Colors.background.card,
        },
        selectedObjective === item.id && {
          borderColor: Colors.interactive.primary,
          backgroundColor: Colors.background.primary,
        }
      ]}
      onPress={() => handleObjectiveSelect(item.id)}
    >
      <ThemedView style={{ position: 'relative' }}>
        <ThemedView style={{
          position: 'absolute',
          top: 0,
          right: 0,
          backgroundColor: item.difficulty === 'Iniciante' ? '#10b981' : item.difficulty === 'Intermediário' ? '#f59e0b' : '#ef4444',
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 12,
          zIndex: 1,
        }}>
          <ThemedText style={{ fontSize: 10, color: Colors.text.primary, fontWeight: '600' }}>{item.difficulty}</ThemedText>
        </ThemedView>

        <ThemedView style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <ThemedView style={{
            backgroundColor: Colors.background.card,
            borderRadius: 8,
            padding: 6,
            borderWidth: 1,
            borderColor: Colors.interactive.border,
            marginRight: 12,
          }}>
            <Ionicons name={getIconName(item.id) as any} size={18} color={Colors.interactive.primary} />
          </ThemedView>
          <ThemedText style={{ fontSize: 16, fontWeight: '600', color: Colors.text.primary, flex: 1 }}>{item.name}</ThemedText>
        </ThemedView>

        <ThemedText style={{ fontSize: 12, color: Colors.text.secondary, lineHeight: 16, marginBottom: 12 }}>{item.description}</ThemedText>

        <ThemedView style={{ alignItems: 'flex-end' }}>
          <TouchableOpacity
            style={{
              padding: 8,
              backgroundColor: selectedObjective === item.id ? Colors.interactive.primary : 'transparent',
              borderRadius: 20,
              borderWidth: 1,
              borderColor: selectedObjective === item.id ? Colors.interactive.primary : Colors.interactive.border,
              shadowColor: Colors.interactive.border,
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.2,
              shadowRadius: 2,
              elevation: 2,
            }}
            onPress={() => handleObjectiveSelect(item.id)}
          >
            <Ionicons
              name={selectedObjective === item.id ? "checkmark" : "add"}
              size={20}
              color={selectedObjective === item.id ? Colors.text.primary : Colors.interactive.primary}
            />
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );

  return (
    <>
      <ScrollView style={{ flex: 1, padding: 20, paddingBottom: 150 }} ref={scrollViewRef}>
      <ThemedView style={{ alignItems: 'center', marginBottom: 32 }}>
        <ThemedText style={{ fontSize: 28, fontWeight: 'bold', color: Colors.text.primary, marginBottom: 8 }}>
          Escolha seu Setup
        </ThemedText>
        <ThemedText style={{ fontSize: 16, color: Colors.text.secondary, textAlign: 'center', lineHeight: 22 }}>
          Selecione a linguagem e o tipo de projeto para receber guias personalizados
        </ThemedText>
      </ThemedView>

      <ThemedView style={{ marginBottom: 32 }}>
        <ThemedText style={{ fontSize: 20, fontWeight: '600', color: Colors.text.primary, marginBottom: 16 }}>
          Linguagem/Framework
        </ThemedText>
        <ThemedView style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {languagesData.languages.map((item: any, index: number) => (
            <ThemedView key={item.id} style={{ width: '48%', marginBottom: 16 }}>
              {renderLanguageItem({ item })}
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>

      <ThemedView style={{ marginBottom: 32 }}>
        <ThemedText style={{ fontSize: 20, fontWeight: '600', color: Colors.text.primary, marginBottom: 16 }}>
          Objetivo do Projeto
        </ThemedText>
        <ThemedView style={{ gap: 16 }}>
          {objectivesData.objectives.map((item: any, index: number) => (
            <ThemedView key={item.id}>
              {renderObjectiveItem({ item })}
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>

      <ThemedView style={{ marginTop: 20 }}>
        <TouchableOpacity
          style={[
            { backgroundColor: Colors.interactive.primary, paddingVertical: 18, paddingHorizontal: 32, borderRadius: 16, alignItems: 'center', elevation: 8, shadowColor: Colors.interactive.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
            (!selectedLanguage || !selectedObjective) && { backgroundColor: '#d1d5db' }
          ]}
          onPress={handleContinue}
          disabled={!selectedLanguage || !selectedObjective}
        >
          <ThemedText style={{ color: '#ffffff', fontSize: 16, fontWeight: '600' }}>
            Ver Guias e Prompts
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={{ marginTop: 40 }} />

      <GlobalFooter />

      <ThemedView style={{ height: 50 }} />

      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <ThemedView style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        }}>
          <ThemedView style={{
            backgroundColor: Colors.background.card,
            borderRadius: 20,
            padding: 32,
            margin: 20,
            alignItems: 'center',
            borderWidth: 2,
            borderColor: Colors.interactive.primary,
            shadowColor: Colors.interactive.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 10,
          }}>
            <Ionicons name="checkmark-circle" size={48} color={Colors.interactive.primary} style={{ marginBottom: 16 }} />
            <ThemedText style={{ fontSize: 20, fontWeight: '600', color: Colors.text.primary, marginBottom: 8, textAlign: 'center' }}>
              Linguagem Selecionada!
            </ThemedText>
            <ThemedText style={{ fontSize: 16, color: Colors.text.secondary, textAlign: 'center', marginBottom: 8 }}>
              {languagesData.languages.find((l: any) => l.id === selectedLanguage)?.name}
            </ThemedText>
            <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, textAlign: 'center' }}>
              Agora role para baixo e selecione o tipo de projeto
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </Modal>
    </ScrollView>
  </>
);
}
