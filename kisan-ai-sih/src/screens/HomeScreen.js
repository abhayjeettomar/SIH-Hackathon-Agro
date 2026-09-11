import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf, FileText, Info, Code, ShieldCheck, Sun, Droplets, MapPin, Activity, HelpCircle, ArrowUp, ArrowDown } from 'lucide-react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { TopRibbon } from '../components/TopRibbon';

export const HomeScreen = ({ navigation }) => {
  const { currentLanguage, toggleLanguage, isOfflineMode, hasSeenTour, completeTour, t } = useAppContext();
  const [activeTab, setActiveTab] = useState('home');

  // Tour State: 1 = Language button, 2 = Soil Analysis card, 0 = Done/Closed
  const [tourStep, setTourStep] = useState(0);

  useEffect(() => {
    if (hasSeenTour === false) {
      setTourStep(1);
    }
  }, [hasSeenTour]);

  const nextTourStep = () => {
    if (tourStep === 1) {
      setTourStep(2);
    } else {
      setTourStep(0); // Finished
      completeTour();
    }
  };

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
        <View style={[styles.primaryActionCard, tourStep === 2 && styles.highlightedElement]}>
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

      {/* Floating Tutorial Button to re-open anytime */}
      {tourStep === 0 && hasSeenTour !== null && (
        <TouchableOpacity style={styles.helpFab} onPress={() => setTourStep(1)}>
          <HelpCircle color="#FFFFFF" size={24} />
          <Text style={styles.helpFabText}>मदद / Help</Text>
        </TouchableOpacity>
      )}

      {/* --- TUTORIAL OVERLAY --- */}
      {tourStep > 0 && (
        <Pressable style={styles.overlay} onPress={nextTourStep}>
          
          {/* STEP 1: Pointing Up to the EN Language Button */}
          {tourStep === 1 && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.step1Container}>
              <View style={styles.arrowUpWrapper}>
                <ArrowUp color="#FACC15" size={32} strokeWidth={3} />
              </View>
              <View style={styles.tooltipBox}>
                <Text style={styles.tooltipHeader}>🌐 भाषा बदलें / Change Language</Text>
                <Text style={styles.tooltipHindi}>
                  अपनी भाषा (हिंदी / English) चुनने के लिए ऊपर दिए गए 'EN' बटन को दबाएं।
                </Text>
                <Text style={styles.tooltipEnglish}>
                  Tap the 'EN' button above to switch between Hindi and English.
                </Text>
                <View style={styles.tooltipFooter}>
                  <Text style={styles.stepIndicator}>1 of 2</Text>
                  <Text style={styles.nextPrompt}>कहीं भी क्लिक करें / Tap anywhere ➔</Text>
                </View>
              </View>
            </Animated.View>
          )}

          {/* STEP 2: Pointing Down to Start Soil Analysis */}
          {tourStep === 2 && (
            <Animated.View entering={FadeInDown.duration(300)} style={styles.step2Container}>
              <View style={styles.tooltipBox}>
                <Text style={styles.tooltipHeader}>🌱 मिट्टी परीक्षण / Soil Test</Text>
                <Text style={styles.tooltipHindi}>
                  अपनी फसल और मिट्टी की नई जांच शुरू करने के लिए इस हरे बॉक्स पर क्लिक करें।
                </Text>
                <Text style={styles.tooltipEnglish}>
                  Tap the green card below to start your AI soil and crop recommendation.
                </Text>
                <View style={styles.tooltipFooter}>
                  <Text style={styles.stepIndicator}>2 of 2</Text>
                  <Text style={styles.nextPrompt}>समाप्त / Done ✓</Text>
                </View>
              </View>
              <View style={styles.arrowDownWrapper}>
                <ArrowDown color="#FACC15" size={32} strokeWidth={3} />
              </View>
            </Animated.View>
          )}

        </Pressable>
      )}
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
  highlightedElement: {
    borderWidth: 3,
    borderColor: '#FACC15',
    elevation: 10,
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
    borderTopColor: Theme.colors.brand.primary,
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
  },

  /* --- Overlay & Tooltip Styles --- */
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    zIndex: 99999,
  },
  step1Container: {
    position: 'absolute',
    top: 65,
    right: 15,
    maxWidth: 320,
    alignItems: 'flex-end',
  },
  arrowUpWrapper: {
    marginRight: 35,
    marginBottom: 4,
  },
  step2Container: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    maxWidth: 420,
    alignSelf: 'center',
    alignItems: 'center',
  },
  arrowDownWrapper: {
    marginTop: 4,
  },
  tooltipBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 12,
    borderWidth: 2,
    borderColor: '#FACC15',
  },
  tooltipHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  tooltipHindi: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    lineHeight: 20,
    marginBottom: 4,
  },
  tooltipEnglish: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    marginBottom: 12,
  },
  tooltipFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 8,
  },
  stepIndicator: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#94A3B8',
  },
  nextPrompt: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
  },
  helpFab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.brand.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 100,
    gap: 6,
  },
  helpFabText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  }
});