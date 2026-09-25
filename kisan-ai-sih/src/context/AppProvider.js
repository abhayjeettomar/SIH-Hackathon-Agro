import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Network from 'expo-network';
import { dictionary } from '../locales/dictionary';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [hasSeenTour, setHasSeenTour] = useState(false);
  
  const [appState, setAppState] = useState({
    state: 'Haryana',
    district: 'Gurugram',
    tehsil: '',
    village: '',
    farmer_name: '',
    land_area_acres: '',
    previousCrop: 'Rice',
    seedBrand: 'Standard',
    fertilizer: 'Urea'
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedLang = await AsyncStorage.getItem('@language');
        if (storedLang) {
          setCurrentLanguage(storedLang);
        }
      } catch (error) {
        console.error('Failed to load language data', error);
      }
    };

    const checkNetwork = async () => {
      try {
        const networkState = await Network.getNetworkStateAsync();
        // If not connected, or internet not reachable, we are in offline mode.
        setIsOfflineMode(!networkState.isConnected || !networkState.isInternetReachable);
      } catch (e) {
        console.warn("Network check failed", e);
      }
    };

    loadData();
    checkNetwork();
    
    // Set up polling for network changes since expo-network doesn't have an event listener for web/all platforms
    const networkInterval = setInterval(checkNetwork, 5000);
    return () => clearInterval(networkInterval);
  }, []);

  const toggleLanguage = async (lang) => {
    try {
      setCurrentLanguage(lang);
      await AsyncStorage.setItem('@language', lang);
    } catch (error) {
      console.error('Failed to save language', error);
    }
  };

  const completeTour = () => {
    setHasSeenTour(true);
  };

  const updateAppState = (key, value) => {
    setAppState(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const t = (key) => {
    return dictionary[currentLanguage][key] || key;
  };

  return (
    <AppContext.Provider value={{
      currentLanguage,
      toggleLanguage,
      appState,
      updateAppState,
      isOfflineMode,
      setIsOfflineMode,
      hasSeenTour,
      completeTour,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
