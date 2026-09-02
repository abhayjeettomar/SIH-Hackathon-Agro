import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Info, Code, ShieldCheck } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Header } from '../components/Header';
import { Card } from '../components/Card';

export const AboutScreen = ({ navigation }) => {
  const { t } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.heroSection}>
          <Info color={Theme.colors.brand.primary} size={48} style={styles.heroIcon} />
          <Text style={styles.title}>{t('aboutTitle')}</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(200)}>
          <Card style={styles.card}>
            <ShieldCheck color={Theme.colors.brand.secondary} size={32} style={styles.icon} />
            <Text style={styles.text}>{t('aboutMission')}</Text>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(300)}>
          <Card style={styles.card}>
            <Code color={Theme.colors.text.secondary} size={32} style={styles.icon} />
            <Text style={styles.text}>{t('aboutTech')}</Text>
          </Card>
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  scrollContent: {
    padding: Theme.spacing.lg,
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: Theme.spacing.xl,
  },
  heroIcon: {
    marginBottom: Theme.spacing.md,
  },
  title: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.text.primary,
    textAlign: 'center',
  },
  card: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
  },
  icon: {
    marginBottom: Theme.spacing.sm,
  },
  text: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  }
});
