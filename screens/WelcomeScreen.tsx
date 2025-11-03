import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, FlatList, ScrollView, TouchableOpacity } from 'react-native';

import { GlobalFooter } from '@/components/global-footer';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';

export default function WelcomeScreen() {
  const { width: screenWidth } = Dimensions.get('window');
  const carouselWidth = screenWidth - 40; // Accounting for padding

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const rocketBounceAnim = useRef(new Animated.Value(0)).current;
  const card1Anim = useRef(new Animated.Value(0)).current;
  const card2Anim = useRef(new Animated.Value(0)).current;
  const card3Anim = useRef(new Animated.Value(0)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  // Carousel data
  const carouselData = [
    {
      id: '1',
      title: 'Prompts Inteligentes',
      description: 'Gere prompts otimizados para ChatGPT, Claude e outras IAs',
      icon: 'bulb',
      color: Colors.interactive.primary,
    },
    {
      id: '2',
      title: 'Guias Personalizados',
      description: 'Orientações específicas baseadas na sua linguagem e objetivo',
      icon: 'compass',
      color: Colors.interactive.primary,
    },
    {
      id: '3',
      title: 'Documentação Completa',
      description: 'Acesse toda a documentação oficial do Tailwind CSS',
      icon: 'book',
      color: Colors.interactive.primary,
    },
    {
      id: '4',
      title: 'Templates Prontos',
      description: 'Use templates pré-configurados para projetos rápidos',
      icon: 'code',
      color: Colors.interactive.primary,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Sequential animations on mount
    Animated.sequence([
      // Title and subtitle fade in
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      // Rocket bounce animation
      Animated.timing(rocketBounceAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      // Staggered cards animation
      Animated.stagger(200, [
        Animated.timing(card1Anim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(card2Anim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(card3Anim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const handleGetStarted = () => {
    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push('/dashboard');
    });
  };

  const handleLearnMore = () => {
    Alert.alert(
      'Sobre o TutorTailWind',
      'Este app é seu assistente pessoal para desenvolvimento com Tailwind CSS usando Inteligência Artificial. Selecione sua linguagem e objetivo para receber guias personalizados e prompts prontos para usar no ChatGPT, Claude ou outras IAs.',
      [{ text: 'Entendi' }]
    );
  };

  return (
    <>
      <ScrollView style={{ flex: 1, padding: 20, paddingBottom: 150 }}>
      <ThemedView style={{ marginTop: 40 }} />
      <Animated.View style={{
        alignItems: 'center',
        marginBottom: 32,
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }]
      }}>
        <ThemedText style={{ fontSize: 36, fontWeight: 'bold', color: Colors.text.primary, marginBottom: 8 }}>
          TutorTailWind
        </ThemedText>
        <ThemedText style={{ fontSize: 18, color: Colors.text.secondary, textAlign: 'center' }}>
          Seu Assistente IA para Tailwind CSS
        </ThemedText>
      </Animated.View>

      <ThemedView style={{ marginBottom: 32 }}>
        <Animated.View style={{
          transform: [{
            translateY: rocketBounceAnim.interpolate({
              inputRange: [0, 0.5, 1],
              outputRange: [0, -10, 0],
            }),
          }],
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Ionicons name="rocket" size={48} color={Colors.interactive.primary} />
        </Animated.View>

        <ThemedText style={{ fontSize: 18, fontWeight: '600', color: Colors.text.primary, textAlign: 'center', marginBottom: 8 }}>
          Recursos Disponíveis
        </ThemedText>

        <FlatList
          data={carouselData}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          snapToInterval={carouselWidth}
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 10 }}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          onMomentumScrollEnd={(event) => {
            const index = Math.round(event.nativeEvent.contentOffset.x / carouselWidth);
            setCurrentIndex(index);
          }}
          renderItem={({ item, index }) => {
            const inputRange = [
              (index - 1) * carouselWidth,
              index * carouselWidth,
              (index + 1) * carouselWidth,
            ];

            const scale = scrollX.interpolate({
              inputRange,
              outputRange: [0.8, 1, 0.8],
            });

            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.6, 1, 0.6],
            });

            return (
              <Animated.View
                style={{
                  width: carouselWidth - 20,
                  marginHorizontal: 10,
                  padding: 24,
                  borderRadius: 16,
                  backgroundColor: Colors.background.primary,
                  borderWidth: 1,
                  borderColor: Colors.interactive.border,
                  shadowColor: Colors.interactive.border,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.15,
                  shadowRadius: 8,
                  elevation: 5,
                  transform: [{ scale }],
                  opacity,
                }}
              >
                <Ionicons
                  name={item.icon as any}
                  size={32}
                  color={item.color}
                  style={{ textAlign: 'center', marginBottom: 16 }}
                />
                <ThemedText style={{
                  fontSize: 18,
                  fontWeight: '600',
                  color: Colors.text.primary,
                  textAlign: 'center',
                  marginBottom: 8
                }}>
                  {item.title}
                </ThemedText>
                <ThemedText style={{
                  fontSize: 14,
                  color: Colors.text.secondary,
                  textAlign: 'center',
                  lineHeight: 20
                }}>
                  {item.description}
                </ThemedText>
              </Animated.View>
            );
          }}
          keyExtractor={(item) => item.id}
        />

        {/* Carousel Indicators */}
        <ThemedView style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 16,
          gap: 8
        }}>
          {carouselData.map((_, index) => (
            <Animated.View
              key={index}
              style={{
                width: currentIndex === index ? 20 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: currentIndex === index
                  ? Colors.interactive.primary
                  : Colors.interactive.border,
              }}
            />
          ))}
        </ThemedView>
      </ThemedView>

      <ThemedView style={{ marginBottom: 32 }}>
        <ThemedText style={{ fontSize: 20, fontWeight: '600', color: Colors.text.primary, marginBottom: 20 }}>
          O que você encontra aqui:
        </ThemedText>

        <Animated.View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          padding: 20,
          borderRadius: 12,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: Colors.interactive.border,
          shadowColor: Colors.interactive.border,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          opacity: card1Anim,
          transform: [{
            translateX: card1Anim.interpolate({
              inputRange: [0, 1],
              outputRange: [-50, 0],
            }),
          }],
          backgroundColor: Colors.background.primary,
        }}>
          <Ionicons name="compass" size={24} color={Colors.interactive.primary} style={{ marginRight: 12, width: 30, textAlign: 'center' }} />
          <ThemedView style={{ flex: 1 }}>
            <ThemedText style={{ fontSize: 16, fontWeight: '600', color: Colors.text.primary, marginBottom: 4 }}>Guias Personalizados</ThemedText>
            <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20 }}>
              Receba orientações específicas baseadas na sua linguagem e objetivo do projeto
            </ThemedText>
          </ThemedView>
        </Animated.View>

        <Animated.View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          padding: 20,
          borderRadius: 12,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: Colors.interactive.border,
          shadowColor: Colors.interactive.border,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          opacity: card2Anim,
          transform: [{
            translateX: card2Anim.interpolate({
              inputRange: [0, 1],
              outputRange: [-50, 0],
            }),
          }],
          backgroundColor: Colors.background.primary,
        }}>
          <Ionicons name="clipboard" size={24} color={Colors.interactive.primary} style={{ marginRight: 12, width: 30, textAlign: 'center' }} />
          <ThemedView style={{ flex: 1 }}>
            <ThemedText style={{ fontSize: 16, fontWeight: '600', color: Colors.text.primary, marginBottom: 4 }}>Prompts Prontos</ThemedText>
            <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20 }}>
              Copie e cole prompts otimizados diretamente no seu assistente de IA favorito
            </ThemedText>
          </ThemedView>
        </Animated.View>

        <Animated.View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          padding: 20,
          borderRadius: 12,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: Colors.interactive.border,
          shadowColor: Colors.interactive.border,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
          opacity: card3Anim,
          transform: [{
            translateX: card3Anim.interpolate({
              inputRange: [0, 1],
              outputRange: [-50, 0],
            }),
          }],
          backgroundColor: Colors.background.primary,
        }}>
          <Ionicons name="book" size={24} color={Colors.interactive.primary} style={{ marginRight: 12, width: 30, textAlign: 'center' }} />
          <ThemedView style={{ flex: 1 }}>
            <ThemedText style={{ fontSize: 16, fontWeight: '600', color: Colors.text.primary, marginBottom: 4 }}>Documentação Completa</ThemedText>
            <ThemedText style={{ fontSize: 14, color: Colors.text.secondary, lineHeight: 20 }}>
              Acesse a documentação oficial do Tailwind CSS organizada por tópicos
            </ThemedText>
          </ThemedView>
        </Animated.View>
      </ThemedView>

      <ThemedView style={{ gap: 12 }}>
        <Animated.View style={{ transform: [{ scale: buttonScaleAnim }] }}>
          <TouchableOpacity style={{ backgroundColor: Colors.interactive.primary, paddingVertical: 16, paddingHorizontal: 32, borderRadius: 8, alignItems: 'center' }} onPress={handleGetStarted}>
            <ThemedText style={{ color: Colors.text.primary, fontSize: 16, fontWeight: '600' }}>
              Começar Agora
            </ThemedText>
          </TouchableOpacity>
        </Animated.View>

        <TouchableOpacity style={{ paddingVertical: 16, paddingHorizontal: 32, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderColor: Colors.interactive.border }} onPress={handleLearnMore}>
          <ThemedText style={{ color: Colors.text.primary, fontSize: 16, fontWeight: '600' }}>
            Saiba Mais
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={{ marginTop: 40 }} />

      <GlobalFooter />

      <ThemedView style={{ height: 50 }} />
      </ScrollView>
    </>
  );
}
