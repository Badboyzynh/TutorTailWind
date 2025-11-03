import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Linking, ScrollView, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

export default function PrivacyScreen() {
  const handleBack = () => {
    router.back();
  };

  const handleContact = () => {
    Linking.openURL('mailto:contato@tutortailwind.com');
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      {/* Header */}
      <ThemedView style={{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        paddingTop: 50,
        borderBottomWidth: 1,
        borderBottomColor: Colors.interactive.border,
        backgroundColor: Colors.background.primary,
      }}>
        <TouchableOpacity onPress={handleBack} style={{
          marginRight: 16,
          padding: 8,
          borderRadius: 20,
          backgroundColor: Colors.interactive.primary + '20'
        }}>
          <Ionicons name="arrow-back" size={20} color={Colors.interactive.primary} />
        </TouchableOpacity>
        <ThemedText style={{
          fontSize: 20,
          fontWeight: '600',
          color: Colors.text.primary,
          flex: 1
        }}>
          Política de Privacidade
        </ThemedText>
        <Ionicons name="shield-checkmark" size={24} color={Colors.interactive.primary} />
      </ThemedView>

      {/* Content */}
      <ScrollView style={{ flex: 1, padding: 20 }}>
        {/* Intro Section */}
        <ThemedView style={{
          backgroundColor: Colors.interactive.primary + '10',
          padding: 20,
          borderRadius: 12,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: Colors.interactive.primary + '30'
        }}>
          <Ionicons name="information-circle" size={32} color={Colors.interactive.primary} style={{ textAlign: 'center', marginBottom: 12 }} />
          <ThemedText style={{
            fontSize: 16,
            fontWeight: '600',
            color: Colors.text.primary,
            textAlign: 'center',
            marginBottom: 8
          }}>
            Compromisso com sua Privacidade
          </ThemedText>
          <ThemedText style={{
            fontSize: 14,
            color: Colors.text.secondary,
            textAlign: 'center',
            lineHeight: 20
          }}>
            O TutorTailWind valoriza sua privacidade. Esta política explica como protegemos seus dados e mantemos a transparência em todas as nossas práticas.
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          marginBottom: 24,
          fontStyle: 'italic'
        }}>
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </ThemedText>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="person" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            1. Informações que Coletamos
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          O TutorTailWind não coleta dados pessoais dos usuários. O aplicativo funciona localmente no seu dispositivo e não requer conexão com internet para suas funcionalidades básicas. Não armazenamos informações em servidores externos nem compartilhamos dados com terceiros.
        </ThemedText>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="analytics" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            2. Como Usamos seus Dados
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          Os dados armazenados localmente (como configurações de idioma, tema e preferências de navegação) são utilizados exclusivamente para melhorar sua experiência no aplicativo. Estes dados nunca são transmitidos para servidores externos, compartilhados com terceiros ou utilizados para fins comerciais.
        </ThemedText>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="lock-closed" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            3. Permissões do Dispositivo
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          O TutorTailWind foi desenvolvido com o princípio da privacidade desde o início. Não solicitamos nenhuma permissão especial do dispositivo, incluindo:
        </ThemedText>

        <ThemedView style={{ paddingLeft: 28, marginBottom: 16 }}>
          <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20, marginBottom: 4 }}>
          • 📷 Acesso à câmera ou galeria
          </ThemedText>
          <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20, marginBottom: 4 }}>
          • 📍 Localização GPS
          </ThemedText>
          <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20, marginBottom: 4 }}>
          • 👥 Contatos e agenda
          </ThemedText>
          <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20, marginBottom: 4 }}>
          • 📱 Microfone ou gravação de áudio
          </ThemedText>
          <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20 }}>
          • 💾 Acesso a arquivos do dispositivo
          </ThemedText>
        </ThemedView>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="shield-checkmark" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            4. Segurança dos Dados
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          Seus dados locais são armazenados de forma segura no seu dispositivo utilizando os mecanismos nativos de segurança do sistema operacional. Não utilizamos servidores externos para armazenar informações pessoais, garantindo que seus dados permaneçam exclusivamente sob seu controle.
        </ThemedText>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="refresh" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            5. Atualizações desta Política
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          Podemos atualizar esta política de privacidade periodicamente para refletir mudanças em nossas práticas ou legislação aplicável. Quando isso ocorrer, a data da última atualização estará sempre visível no topo desta página. Recomendamos que você revise esta política regularmente.
        </ThemedText>

        <ThemedView style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 12,
          marginTop: 20
        }}>
          <Ionicons name="mail" size={20} color={Colors.interactive.primary} style={{ marginRight: 8 }} />
          <ThemedText style={{
            fontSize: 18,
            fontWeight: '600',
            color: Colors.text.primary
          }}>
            6. Entre em Contato
          </ThemedText>
        </ThemedView>

        <ThemedText style={{
          fontSize: 14,
          color: Colors.text.secondary,
          lineHeight: 20,
          marginBottom: 16,
          paddingLeft: 28
        }}>
          Valorizamos sua opinião e estamos sempre disponíveis para esclarecer dúvidas sobre nossa política de privacidade ou práticas de dados. Entre em contato conosco:
        </ThemedText>

        <ThemedView style={{
          backgroundColor: Colors.interactive.primary + '10',
          padding: 20,
          borderRadius: 12,
          marginBottom: 40,
          borderWidth: 1,
          borderColor: Colors.interactive.primary + '30',
          marginLeft: 28,
          marginRight: 20
        }}>
          <Ionicons name="mail-outline" size={24} color={Colors.interactive.primary} style={{ textAlign: 'center', marginBottom: 8 }} />
          <TouchableOpacity onPress={handleContact} style={{ alignItems: 'center' }}>
            <ThemedText style={{
              fontSize: 16,
              fontWeight: '600',
              color: Colors.interactive.primary,
              textAlign: 'center',
              marginBottom: 4
            }}>
              contato@tutortailwind.com
            </ThemedText>
            <ThemedText style={{
              fontSize: 12,
              color: Colors.text.secondary,
              textAlign: 'center'
            }}>
              Toque para enviar e-mail
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Footer */}
        <ThemedView style={{
          backgroundColor: Colors.background.primary,
          padding: 20,
          borderTopWidth: 1,
          borderTopColor: Colors.interactive.border,
          marginTop: 20
        }}>
          <ThemedText style={{
            fontSize: 12,
            color: Colors.text.secondary,
            textAlign: 'center',
            fontStyle: 'italic'
          }}>
            TutorTailWind - Seu assistente de IA para desenvolvimento Tailwind CSS
          </ThemedText>
          <ThemedText style={{
            fontSize: 10,
            color: Colors.text.secondary,
            textAlign: 'center',
            marginTop: 8
          }}>
            Desenvolvido com ❤️ para a comunidade de desenvolvedores
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}