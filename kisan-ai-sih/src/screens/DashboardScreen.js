import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ToastAndroid, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import { Sun } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { CustomInput } from '../components/CustomInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { SearchableSelect } from '../components/SearchableSelect';
import locations from '../data/locations.json';
import { fetchAgronomyData } from '../utils/agronomyEngine';

export const DashboardScreen = ({ navigation }) => {
  const { 
    currentLanguage, toggleLanguage, 
    appState, updateAppState, 
    isOfflineMode, t 
  } = useAppContext();

  const [isLoadingGeodata, setIsLoadingGeodata] = React.useState(false);

  const states = Object.keys(locations).sort();
  const districts = appState.state ? locations[appState.state].sort() : [];

  const handleStateChange = (val) => {
    updateAppState('state', val);
    updateAppState('district', ''); // Reset district when state changes
    updateAppState('agronomyData', null);
  };

  const handleDistrictChange = (val) => {
    updateAppState('district', val);
    setIsLoadingGeodata(true);
    
    // Simulate API fetch delay
    setTimeout(() => {
      const data = fetchAgronomyData(appState.state, val);
      updateAppState('agronomyData', data);
      setIsLoadingGeodata(false);
    }, 1200);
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
      <Header navigation={navigation} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Module A: Context Bar */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(100)} style={styles.contextBar}>
          <View style={styles.contextIconBg}>
            <Sun color={Theme.colors.accent.warning} size={20} />
          </View>
          <Text style={styles.contextText}>{t('weatherMock')}{t(appState.district.toLowerCase())}</Text>
        </Animated.View>

        {/* Module B: Location Data */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(200)}>
          <Card>
            <Text style={styles.cardTitle}>{t('locationDetails')}</Text>
            <SearchableSelect 
              label="State"
              value={appState.state}
              options={states}
              onSelect={handleStateChange}
              placeholder="Search State..."
            />
            <SearchableSelect 
              label="District"
              value={appState.district}
              options={districts}
              onSelect={handleDistrictChange}
              placeholder="Search District..."
              disabled={!appState.state}
            />
          </Card>
        </Animated.View>

        {/* Module B.5: Geospatial Simulation Result */}
        {isLoadingGeodata && (
          <Animated.View entering={FadeInUp.springify()}>
            <Card style={styles.loadingCard}>
              <Text style={styles.loadingText}>📡 Fetching SoilGrids & IMDLib Data...</Text>
            </Card>
          </Animated.View>
        )}

        {!isLoadingGeodata && appState.agronomyData && (
          <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8)}>
            <Card style={styles.geoCard}>
              <Text style={styles.geoTitle}>Detected Geospatial Profile</Text>
              
              <View style={styles.geoRow}>
                <View style={styles.geoBox}>
                  <Text style={styles.geoLabel}>Soil Type</Text>
                  <Text style={styles.geoValue}>{appState.agronomyData.soilType}</Text>
                </View>
                <View style={styles.geoBox}>
                  <Text style={styles.geoLabel}>Avg Rainfall</Text>
                  <Text style={styles.geoValue}>{appState.agronomyData.climate.rainfall}mm</Text>
                </View>
              </View>

              <Text style={styles.geoLabel}>Texture Profile (Sand/Silt/Clay)</Text>
              <View style={styles.textureBar}>
                <View style={[styles.textureSegment, { backgroundColor: '#FCD34D', width: `${appState.agronomyData.texture.sand}%` }]} />
                <View style={[styles.textureSegment, { backgroundColor: '#D4D4D8', width: `${appState.agronomyData.texture.silt}%` }]} />
                <View style={[styles.textureSegment, { backgroundColor: '#B45309', width: `${appState.agronomyData.texture.clay}%` }]} />
              </View>
              <View style={styles.textureLegend}>
                <Text style={styles.legendText}>🟡 Sand {appState.agronomyData.texture.sand}%</Text>
                <Text style={styles.legendText}>⚪ Silt {appState.agronomyData.texture.silt}%</Text>
                <Text style={styles.legendText}>🟤 Clay {appState.agronomyData.texture.clay}%</Text>
              </View>
            </Card>
          </Animated.View>
        )}
        {/* Module C: Farmer Details */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(300)}>
        <Card>
          <Text style={styles.cardTitle}>Farmer Details</Text>
          <CustomInput 
            placeholder="Farmer Name"
            value={appState.farmer_name}
            onChangeText={(val) => updateAppState('farmer_name', val)}
          />
          <CustomInput 
            placeholder="Tehsil"
            value={appState.tehsil}
            onChangeText={(val) => updateAppState('tehsil', val)}
          />
          <CustomInput 
            placeholder="Village"
            value={appState.village}
            onChangeText={(val) => updateAppState('village', val)}
          />
          <CustomInput 
            placeholder="Land Area (Acres)"
            value={appState.land_area_acres.toString()}
            onChangeText={(val) => updateAppState('land_area_acres', val)}
            keyboardType="numeric"
          />
        </Card>
        </Animated.View>

        {/* Module D: Agronomy Data */}
        <Animated.View entering={FadeInDown.springify().damping(14).mass(0.8).delay(400)}>
        <Card>
          <Text style={styles.cardTitle}>Agronomy Inputs</Text>
          
          <SearchableSelect 
            label="Intended Crop"
            value={appState.previousCrop}
            options={['Rice', 'Wheat', 'Maize', 'Cotton', 'Sugarcane', 'Jute', 'Groundnut', 'Soyabean', 'Gram', 'Moong(Green Gram)']}
            onSelect={(val) => updateAppState('previousCrop', val)}
            placeholder="Select Crop..."
          />
          
          <SearchableSelect 
            label="Seed Variety"
            value={appState.seedBrand}
            options={['Standard', 'Hybrid', 'Desi', 'High Yielding Variety (HYV)']}
            onSelect={(val) => updateAppState('seedBrand', val)}
            placeholder="Select Seed..."
          />

          <SearchableSelect 
            label="Fertilizer Type"
            value={appState.fertilizer}
            options={['Urea', 'DAP', 'NPK 12:32:16', 'SSP', 'MOP', 'Organic Manure']}
            onSelect={(val) => updateAppState('fertilizer', val)}
            placeholder="Select Fertilizer..."
          />
        </Card>
        </Animated.View>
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
  scrollContent: {
    padding: Theme.spacing.md,
    paddingBottom: 100, // For sticky footer
  },
  contextBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: Theme.spacing.sm,
    borderRadius: Theme.radius.pill,
    marginBottom: Theme.spacing.lg,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  contextIconBg: {
    backgroundColor: '#FEF3C7',
    padding: 6,
    borderRadius: 16,
  },
  contextText: {
    marginLeft: Theme.spacing.sm,
    fontSize: Theme.typography.caption.fontSize,
    color: '#92400E',
    fontWeight: '600',
  },
  cardTitle: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: Theme.typography.h2.fontWeight,
    color: Theme.colors.brand.primary,
    marginBottom: Theme.spacing.md,
  },
  loadingCard: {
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    padding: Theme.spacing.lg,
  },
  loadingText: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  geoCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  geoTitle: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.brand.primary,
    marginBottom: Theme.spacing.md,
  },
  geoRow: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
    marginBottom: Theme.spacing.md,
  },
  geoBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: Theme.spacing.sm,
    borderRadius: Theme.radius.sm,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  geoLabel: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.secondary,
    marginBottom: 2,
  },
  geoValue: {
    fontSize: Theme.typography.body.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  textureBar: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: Theme.spacing.xs,
    marginBottom: Theme.spacing.sm,
  },
  textureSegment: {
    height: '100%',
  },
  textureLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  legendText: {
    fontSize: 10,
    color: Theme.colors.text.secondary,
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
