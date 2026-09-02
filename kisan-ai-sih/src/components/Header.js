import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { WifiOff, Wifi, Home } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { PrimaryButton } from './PrimaryButton';

export const Header = ({ navigation, showHomeButton = true }) => {
  const { currentLanguage, toggleLanguage, isOfflineMode, t } = useAppContext();

  const handleLanguageToggle = () => {
    toggleLanguage(currentLanguage === 'en' ? 'hi' : 'en');
  };

  return (
    <View style={styles.appBar}>
      <View style={styles.leftContainer}>
        {showHomeButton && (
          <TouchableOpacity 
            style={styles.homeButton} 
            onPress={() => navigation.navigate('Home')}
            accessibilityRole="button"
            accessibilityLabel="Home"
          >
            <Home color={Theme.colors.brand.primary} size={20} />
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.appName}>{t('appTitle')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.rightContainer}>
        <PrimaryButton 
          title={currentLanguage.toUpperCase()} 
          onPress={handleLanguageToggle} 
          variant="outline"
          style={styles.langToggle}
        />
        {isOfflineMode ? 
          <WifiOff color={Theme.colors.text.primary} size={24} /> : 
          <Wifi color={Theme.colors.brand.primary} size={24} />
        }
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface.card,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  homeButton: {
    backgroundColor: Theme.colors.background.secondary,
    padding: 8,
    borderRadius: 20,
    marginRight: Theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  appName: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.brand.primary,
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  langToggle: {
    minHeight: 36,
    paddingHorizontal: 12,
    marginRight: 12,
  }
});
