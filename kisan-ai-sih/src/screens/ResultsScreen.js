import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ToastAndroid, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, AlertTriangle, CheckCircle } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';

export const ResultsScreen = ({ navigation, route }) => {
  const { data } = route.params;
  const { t } = useAppContext();

  // Mock logic based on input
  const isGoodScenario = data.fertilizer.toLowerCase() !== 'urea';
  const isGurugram = data.district === 'Gurugram';

  const handleSave = () => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(t('reportSaved'), ToastAndroid.SHORT);
    } else {
      Alert.alert(t('reportSaved'));
    }
  };

  const handleConsult = () => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(t('consultExpertMessage'), ToastAndroid.SHORT);
    } else {
      Alert.alert(t('consultExpertMessage'));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appBar}>
        <ArrowLeft 
          color={Theme.colors.brand.primary} 
          size={24} 
          onPress={() => navigation.popToTop()} 
          accessibilityRole="button"
          accessibilityLabel="Back to Dashboard"
        />
        <Text style={styles.appName}>{t('aiReportTitle')}</Text>
        <View style={{width: 24}} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Module */}
        <View style={[styles.hero, { backgroundColor: isGoodScenario ? Theme.colors.brand.secondary : Theme.colors.accent.warning }]}>
          <Text style={styles.heroText}>
            {isGoodScenario ? t('highlyFavorable') : t('cautionAdvised')}
          </Text>
        </View>

        {/* Data Module A: Soil Profile */}
        <Card>
          <Text style={styles.sectionTitle}>{t('detectedSoilType')}</Text>
          <Text style={styles.dataText}>
            {isGurugram ? t('soilGurugram') : data.district + ' Soil'}
          </Text>
          <Text style={styles.subDataText}>{t('phLevel')}</Text>
          <Text style={styles.subDataText}>{t('organicCarbon')}</Text>
        </Card>

        {/* Data Module B: Seed Compatibility */}
        <Card>
          <Text style={styles.sectionTitle}>{t('seedCompatibility')}</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '85%' }]} />
          </View>
          <Text style={styles.subDataText}>85% {t('geneticMatch')}</Text>
        </Card>

        {/* Data Module C: AI Fertilizer Recommendations */}
        <Card>
          <Text style={styles.sectionTitle}>{t('aiRecommendations')}</Text>
          {!isGoodScenario ? (
            <View style={styles.recommendationItem}>
              <AlertTriangle color={Theme.colors.accent.warning} size={24} />
              <Text style={styles.recommendationText}>{t('ureaWarning')}</Text>
            </View>
          ) : (
            <View style={styles.recommendationItem}>
              <CheckCircle color={Theme.colors.brand.primary} size={24} />
              <Text style={styles.recommendationText}>Current fertilizer regimen is optimal for the detected soil profile.</Text>
            </View>
          )}
        </Card>
      </ScrollView>

      {/* Bottom Action Area */}
      <View style={styles.footer}>
        <PrimaryButton 
          title={t('saveOffline')}
          onPress={handleSave}
          variant="outline"
          style={styles.halfButton}
        />
        <PrimaryButton 
          title={t('consultExpert')}
          onPress={handleConsult}
          style={styles.halfButton}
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
  scrollContent: {
    padding: Theme.spacing.md,
    paddingBottom: 100, // For footer
  },
  hero: {
    padding: Theme.spacing.lg,
    borderRadius: 8,
    marginBottom: Theme.spacing.md,
    alignItems: 'center',
  },
  heroText: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h1.fontWeight,
    color: Theme.colors.surface.card,
  },
  sectionTitle: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.brand.primary,
    marginBottom: Theme.spacing.sm,
  },
  dataText: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.xs,
  },
  subDataText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.secondary,
    marginBottom: 4,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    marginBottom: Theme.spacing.sm,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Theme.colors.brand.primary,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Theme.spacing.sm,
  },
  recommendationText: {
    flex: 1,
    marginLeft: Theme.spacing.sm,
    fontSize: Theme.typography.body.fontSize,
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
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfButton: {
    flex: 1,
    marginHorizontal: Theme.spacing.xs,
    paddingHorizontal: 0, // Reset default padding to fit
  }
});
