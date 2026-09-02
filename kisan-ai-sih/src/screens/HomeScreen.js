import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf, FileText, Info, Code, ShieldCheck, Sun, Droplets, MapPin, Activity } from 'lucide-react-native';
import Animated, { FadeInDown, FadeIn, ZoomIn } from 'react-native-reanimated';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { TopRibbon } from '../components/TopRibbon';

export const HomeScreen = ({ navigation }) => {
  const { currentLanguage, toggleLanguage, isOfflineMode, t } = useAppContext();
  const [activeTab, setActiveTab] = useState('home');

  const renderHomeContent = () => (
    <Animated.View entering={FadeIn.duration(400)} style={styles.tabContent}>
      
      {/* Weather & Location Snippet */}
      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={styles.headerRow}>
        <View style={styles.locationBadge}>
          <MapPin color={Theme.colors.brand.primary} size={16} />
          <Text style={styles.locationText}>Haryana, India</Text>
        </View>
        <View style={styles.weatherBadge}>
          <Sun color={Theme.colors.accent.warning} size={16} />
          <Text style={styles.weatherText}>32°C • Optimal</Text>
        </View>
      </Animated.View>

      {/* Main Hero Card (Start Analysis) */}
      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(200)}>
        <View style={styles.primaryActionCard}>
          <View style={styles.primaryActionHeader}>
            <View style={styles.glassCircle}>
              <Leaf color={Theme.colors.surface.card} size={32} />
            </View>
            <View style={{ flex: 1, marginLeft: Theme.spacing.md }}>
              <Text style={styles.primaryActionTitle}>{t('startAnalysis')}</Text>
              <Text style={styles.primaryActionDesc}>
                Get instant AI recommendations for maximum yield.
              </Text>
            </View>
          </View>
          <PrimaryButton 
            title={t('startAnalysis')}
            onPress={() => navigation.navigate('Dashboard')}
            style={styles.actionButton}
            variant="outline"
          />
        </View>
      </Animated.View>

      {/* Soil Health Ring Mock */}
      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(300)}>
        <Card style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.sectionTitle}>Regional Soil Health</Text>
            <Activity color={Theme.colors.brand.primary} size={20} />
          </View>
          <View style={styles.statsRow}>
            <View style={styles.ringContainer}>
              <View style={styles.mockRing}>
                <Text style={styles.ringText}>82%</Text>
              </View>
              <Text style={styles.ringSubtext}>Index</Text>
            </View>
            <View style={styles.statsDetails}>
              <View style={styles.statItem}>
                <Droplets color={Theme.colors.brand.secondary} size={18} />
                <Text style={styles.statText}>Moisture: Good</Text>
              </View>
              <View style={styles.statItem}>
                <Leaf color={Theme.colors.brand.primary} size={18} />
                <Text style={styles.statText}>Nitrogen: Low</Text>
              </View>
            </View>
          </View>
        </Card>
      </Animated.View>

    </Animated.View>
  );

  const renderSavedContent = () => (
    <Animated.View entering={FadeIn.duration(400)} style={styles.tabContent}>
      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={styles.emptyState}>
        <FileText color={Theme.colors.text.secondary} size={64} style={{ marginBottom: Theme.spacing.md, opacity: 0.5 }} />
        <Text style={styles.emptyStateText}>No saved reports yet</Text>
        <Text style={styles.emptyStateSubtext}>Your offline analysis reports will securely appear here.</Text>
      </Animated.View>
    </Animated.View>
  );

  const renderAboutContent = () => (
    <Animated.View entering={FadeIn.duration(400)} style={styles.tabContent}>
      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={styles.heroSection}>
        <Info color={Theme.colors.brand.primary} size={48} style={styles.heroIcon} />
        <Text style={styles.welcomeText}>{t('aboutTitle')}</Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(200)}>
        <Card style={styles.aboutCard}>
          <ShieldCheck color={Theme.colors.brand.secondary} size={32} style={styles.cardIcon} />
          <Text style={styles.aboutText}>{t('aboutMission')}</Text>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(300)}>
        <Card style={styles.aboutCard}>
          <Code color={Theme.colors.text.secondary} size={32} style={styles.cardIcon} />
          <Text style={styles.aboutText}>{t('aboutTech')}</Text>
        </Card>
      </Animated.View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header navigation={navigation} showHomeButton={false} />
      <TopRibbon activeTab={activeTab} setActiveTab={setActiveTab} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && renderHomeContent()}
        {activeTab === 'saved' && renderSavedContent()}
        {activeTab === 'about' && renderAboutContent()}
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
    padding: Theme.spacing.md,
    paddingBottom: Theme.spacing.xl,
  },
  tabContent: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.md,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.pill,
  },
  locationText: {
    marginLeft: 6,
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.primary,
    fontWeight: '600',
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Theme.radius.pill,
  },
  weatherText: {
    marginLeft: 6,
    fontSize: Theme.typography.caption.fontSize,
    color: '#92400E',
    fontWeight: '600',
  },
  primaryActionCard: {
    padding: Theme.spacing.lg,
    borderRadius: Theme.radius.lg,
    backgroundColor: Theme.colors.brand.primary,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  primaryActionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  glassCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryActionTitle: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.surface.card,
    marginBottom: 4,
  },
  primaryActionDesc: {
    fontSize: Theme.typography.caption.fontSize,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  actionButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: Theme.radius.pill,
    backgroundColor: Theme.colors.surface.card,
    borderColor: Theme.colors.surface.card,
  },
  statsCard: {
    padding: Theme.spacing.lg,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ringContainer: {
    alignItems: 'center',
    marginRight: Theme.spacing.lg,
  },
  mockRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: Theme.colors.brand.secondary,
    borderTopColor: Theme.colors.brand.primary, // Simulate 82%
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringText: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  ringSubtext: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.secondary,
    marginTop: 4,
  },
  statsDetails: {
    flex: 1,
    gap: Theme.spacing.sm,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background.primary,
    padding: Theme.spacing.sm,
    borderRadius: Theme.radius.sm,
  },
  statText: {
    marginLeft: Theme.spacing.sm,
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.primary,
    fontWeight: '500',
  },
  heroSection: {
    alignItems: 'center',
    marginVertical: Theme.spacing.xl,
  },
  heroIcon: {
    marginBottom: Theme.spacing.md,
  },
  welcomeText: {
    fontSize: Theme.typography.h1.fontSize,
    color: Theme.colors.text.primary,
    fontWeight: Theme.typography.h1.fontWeight,
    textAlign: 'center',
    lineHeight: 34,
  },
  aboutCard: {
    alignItems: 'center',
    paddingVertical: Theme.spacing.lg,
  },
  cardIcon: {
    marginBottom: Theme.spacing.md,
  },
  aboutText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl,
    marginTop: Theme.spacing.xl,
  },
  emptyStateText: {
    fontSize: Theme.typography.h2.fontSize,
    color: Theme.colors.text.primary,
    fontWeight: 'bold',
  },
  emptyStateSubtext: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.secondary,
    marginTop: Theme.spacing.sm,
    textAlign: 'center',
  }
});
