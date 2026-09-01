import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ToastAndroid, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { Sun, WifiOff, Wifi } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Card } from '../components/Card';
import { CustomInput } from '../components/CustomInput';
import { PrimaryButton } from '../components/PrimaryButton';

export const DashboardScreen = ({ navigation }) => {
  const { 
    currentLanguage, toggleLanguage, 
    appState, updateAppState, 
    isOfflineMode, t 
  } = useAppContext();

  const handleLanguageToggle = () => {
    toggleLanguage(currentLanguage === 'en' ? 'hi' : 'en');
  };

  const handleVoicePress = () => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(t('voiceSimulation'), ToastAndroid.SHORT);
    } else {
      Alert.alert(t('voiceSimulation'));
    }
  };

  const handleAnalyze = () => {
    if (!appState.previousCrop || !appState.seedBrand || !appState.fertilizer) {
      Alert.alert('Required Fields', 'Please fill all agronomy data fields.');
      return;
    }
    navigation.navigate('Processing', { data: appState });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appBar}>
        <Text style={styles.appName}>{t('appTitle')}</Text>
        <View style={styles.appBarActions}>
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

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Module A: Context Bar */}
        <View style={styles.contextBar}>
          <Sun color={Theme.colors.accent.warning} size={20} />
          <Text style={styles.contextText}>{t('weatherMock')}{t(appState.district.toLowerCase())}</Text>
        </View>

        {/* Module B: Location Data */}
        <Card>
          <Text style={styles.cardTitle}>{t('locationDetails')}</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={appState.state}
              onValueChange={(val) => updateAppState('state', val)}
              style={styles.picker}
            >
              <Picker.Item label={t('haryana')} value="Haryana" />
              <Picker.Item label={t('punjab')} value="Punjab" />
              <Picker.Item label={t('maharashtra')} value="Maharashtra" />
            </Picker>
          </View>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={appState.district}
              onValueChange={(val) => updateAppState('district', val)}
              style={styles.picker}
            >
              <Picker.Item label={t('gurugram')} value="Gurugram" />
              <Picker.Item label={t('karnal')} value="Karnal" />
              <Picker.Item label={t('pune')} value="Pune" />
            </Picker>
          </View>
        </Card>

        {/* Module C: Agronomy Data */}
        <Card>
          <CustomInput 
            placeholder={t('previousCrop')}
            value={appState.previousCrop}
            onChangeText={(val) => updateAppState('previousCrop', val)}
            iconName="Mic"
            onIconPress={handleVoicePress}
          />
          <CustomInput 
            placeholder={t('seedBrand')}
            value={appState.seedBrand}
            onChangeText={(val) => updateAppState('seedBrand', val)}
            iconName="Mic"
            onIconPress={handleVoicePress}
          />
          <CustomInput 
            placeholder={t('currentFertilizer')}
            value={appState.fertilizer}
            onChangeText={(val) => updateAppState('fertilizer', val)}
            iconName="Mic"
            onIconPress={handleVoicePress}
          />
        </Card>
      </ScrollView>

      {/* Module D: Action Area */}
      <View style={styles.footer}>
        <PrimaryButton 
          title={t('analyzeSoil')}
          onPress={handleAnalyze}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.surface.card,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  appName: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.brand.primary,
  },
  appBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  langToggle: {
    minHeight: 36,
    paddingHorizontal: 12,
    marginRight: 12,
  },
  scrollContent: {
    padding: Theme.spacing.md,
    paddingBottom: 100, // For sticky footer
  },
  contextBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface.card,
    padding: Theme.spacing.sm,
    borderRadius: 8,
    marginBottom: Theme.spacing.md,
  },
  contextText: {
    marginLeft: Theme.spacing.sm,
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.secondary,
  },
  cardTitle: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.brand.primary,
    marginBottom: Theme.spacing.md,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: Theme.colors.text.secondary,
    borderRadius: 8,
    marginBottom: Theme.spacing.md,
    overflow: 'hidden',
  },
  picker: {
    minHeight: 48,
    width: '100%',
    color: Theme.colors.text.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Theme.spacing.md,
    backgroundColor: Theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  }
});
