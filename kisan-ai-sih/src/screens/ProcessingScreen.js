import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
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

    // Navigation timer or API call
    const processData = async () => {
      try {
        // New FarmerInput payload matching Ultimate Kisan AI Backend
        const payload = {
          state: data.state || "Haryana",
          district: data.district || "Gurugram",
          tehsil: data.tehsil || "Sample Tehsil",
          village: data.village || "Sample Village",
          farmer_name: data.farmer_name || "Anonymous",
          crop: data.previousCrop || "Rice",
          seed_variety: data.seedBrand || "Standard",
          fertilizer: data.fertilizer || "Urea",
          land_area_acres: parseFloat(data.land_area_acres) || 2.5,
          season: "Kharif",
          rainfall: data.agronomyData?.climate?.rainfall || 800.0,
          temperature: 25.0,
          n: data.agronomyData?.npk?.n || 40.0,
          p: data.agronomyData?.npk?.p || 40.0,
          k: data.agronomyData?.npk?.k || 40.0,
          ph: 6.5
        };

        let response;
        try {
          response = await fetch('http://localhost:8002/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        } catch (err) {
          response = await fetch('http://localhost:8000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }

        if (response.ok) {
          const apiResult = await response.json();
          // Pass API result to ResultsScreen
          navigation.replace('Results', { data: { ...data, apiResult } });
          return;
        } else {
          const errorData = await response.json();
          Alert.alert("AI Backend Error", errorData.detail || "Invalid input detected.");
          navigation.goBack();
        }
      } catch (error) {
        Alert.alert("Connection Failed", "Could not connect to the Ultimate Kisan AI Backend. Please ensure the server is running.");
        navigation.goBack();
      }
    };

    processData();

    return () => {
      clearInterval(textInterval);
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
