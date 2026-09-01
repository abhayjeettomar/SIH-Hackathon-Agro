import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';
import { Cpu } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';

export const ProcessingScreen = ({ navigation, route }) => {
  const { data } = route.params;
  const { t } = useAppContext();
  const [textIndex, setTextIndex] = useState(0);

  const loadingTexts = [
    'analyzingTopsoil',
    'evaluatingGenetics',
    'generatingSchedule'
  ];

  const scale = useSharedValue(1);

  useEffect(() => {
    // Pulse animation
    scale.value = withRepeat(
      withTiming(1.2, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );

    // Text rotation
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1500);

    // Navigation timer
    const navTimer = setTimeout(() => {
      navigation.replace('Results', { data });
    }, 4500);

    return () => {
      clearInterval(textInterval);
      clearTimeout(navTimer);
    };
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, animatedStyle]}>
        <Cpu color={Theme.colors.brand.primary} size={80} />
      </Animated.View>
      <Text style={styles.text}>{t(loadingTexts[textIndex])}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.surface.card,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacing.xl,
  },
  iconContainer: {
    marginBottom: Theme.spacing.xl,
  },
  text: {
    fontSize: Theme.typography.h2.fontSize,
    color: Theme.colors.brand.primary,
    fontWeight: Theme.typography.h2.fontWeight,
    textAlign: 'center',
  }
});
