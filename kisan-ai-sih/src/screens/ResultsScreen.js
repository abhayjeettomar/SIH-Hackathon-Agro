import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ToastAndroid, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, AlertTriangle, CheckCircle } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Header } from '../components/Header';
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
      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Module: Yield & Price Forecast */}
        {data.apiResult ? (
          <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={[styles.hero, { backgroundColor: Theme.colors.brand.primary }]}>
            <Text style={styles.heroSubText}>Predicted Yield</Text>
            <Text style={styles.heroText}>
              {data.apiResult.predicted_yield_per_hectare.toFixed(2)} Tons / Ha
            </Text>
            
            <View style={styles.heroDivider} />
            
            <Text style={styles.heroSubText}>Predicted Total Production</Text>
            <Text style={styles.heroText}>
              {data.apiResult.predicted_total_production.toFixed(2)} Tons
            </Text>
            
              <>
                <View style={styles.heroDivider} />
                <Text style={styles.heroSubText}>Expected Market Price</Text>
                <Text style={styles.heroText}>
                  ₹{data.apiResult.predicted_market_price_per_quintal.toFixed(2)} / Qtl
                </Text>
                
                <View style={styles.heroDivider} />
                <Text style={styles.heroSubText}>Govt MSP</Text>
                <Text style={styles.heroText}>
                  ₹{data.apiResult.predicted_msp_per_quintal.toFixed(2)} / Qtl
                </Text>
                
                <View style={styles.heroDivider} />
                <Text style={[styles.heroSubText, { color: Theme.colors.accent.warning }]}>AI Recommendation</Text>
                <Text style={styles.heroText}>
                  {data.apiResult.recommendation}
                </Text>
              </>
            )}
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={[styles.hero, { backgroundColor: isGoodScenario ? Theme.colors.brand.secondary : Theme.colors.accent.warning }]}>
            <Text style={styles.heroText}>
              {isGoodScenario ? t('highlyFavorable') : t('cautionAdvised')}
            </Text>
          </Animated.View>
        )}

        {/* Data Module B: Soil Profile & NPK */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(200)}>
          <Card>
            <Text style={styles.sectionTitle}>{t('detectedSoilType')}</Text>
            <Text style={styles.dataText}>
              {isGurugram ? t('soilGurugram') : data.district + ' Soil'}
            </Text>
            <View style={{ marginTop: 8 }}>
              <Text style={styles.subDataText}>Nitrogen (N) - {data.agronomyData ? data.agronomyData.npk.n : 42} mg/kg</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.min(100, (data.agronomyData ? data.agronomyData.npk.n : 42))}%`, backgroundColor: '#EF4444' }]} />
              </View>
              
              <Text style={styles.subDataText}>Phosphorus (P) - {data.agronomyData ? data.agronomyData.npk.p : 68} mg/kg</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.min(100, (data.agronomyData ? data.agronomyData.npk.p : 68))}%`, backgroundColor: '#F59E0B' }]} />
              </View>

              <Text style={styles.subDataText}>Potassium (K) - {data.agronomyData ? data.agronomyData.npk.k : 91} mg/kg</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${Math.min(100, (data.agronomyData ? data.agronomyData.npk.k : 91))}%`, backgroundColor: Theme.colors.brand.primary }]} />
              </View>
            </View>
          </Card>
        </Animated.View>

        {/* Data Module C: Seed Compatibility */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(300)}>
          <Card>
            <Text style={styles.sectionTitle}>{t('seedCompatibility')}</Text>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '85%' }]} />
            </View>
            <Text style={styles.subDataText}>85% {t('geneticMatch')}</Text>
          </Card>
        </Animated.View>

        {/* Data Module D: AI Fertilizer Recommendations */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(400)}>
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
        </Animated.View>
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
  scrollContent: {
    padding: Theme.spacing.md,
    paddingBottom: 100, // For footer
  },
  hero: {
    padding: Theme.spacing.lg,
    borderRadius: Theme.radius.lg,
    marginBottom: Theme.spacing.lg,
    alignItems: 'center',
    ...Theme.shadows.medium,
  },
  heroText: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: Theme.typography.h1.fontWeight,
    color: Theme.colors.surface.card,
    textAlign: 'center',
  },
  heroSubText: {
    fontSize: Theme.typography.caption.fontSize,
    color: '#E2E8F0',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 8,
  },
  heroDivider: {
    height: 1,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 12,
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
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginBottom: Theme.spacing.md,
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
