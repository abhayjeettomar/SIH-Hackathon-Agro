import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { PrimaryButton } from '../components/PrimaryButton';

export const OnboardingScreen = ({ navigation }) => {
  const { toggleLanguage, t } = useAppContext();

  const handleLanguageSelect = async (lang) => {
    await toggleLanguage(lang);
    navigation.replace('Dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topSection}>
        <Leaf color={Theme.colors.surface.card} size={80} style={styles.icon} />
        <Text style={styles.title}>{t('appTitle')}</Text>
        <Text style={styles.tagline}>{t('tagline')}</Text>
      </View>
      
      <View style={styles.bottomSection}>
        <PrimaryButton 
          title="Continue in English" 
          onPress={() => handleLanguageSelect('en')} 
          style={styles.button}
        />
        <PrimaryButton 
          title="हिंदी में आगे बढ़ें" 
          onPress={() => handleLanguageSelect('hi')} 
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.brand.primary,
  },
  topSection: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    marginBottom: Theme.spacing.lg,
  },
  title: {
    fontSize: Theme.typography.h1.fontSize,
    fontWeight: Theme.typography.h1.fontWeight,
    color: Theme.colors.surface.card,
    marginBottom: Theme.spacing.xs,
  },
  tagline: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.surface.card,
    opacity: 0.9,
  },
  bottomSection: {
    flex: 1,
    paddingHorizontal: Theme.spacing.lg,
    justifyContent: 'center',
    backgroundColor: Theme.colors.background.primary,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  button: {
    marginBottom: Theme.spacing.md,
  }
});
