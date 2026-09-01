import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dictionary } from '../locales/dictionary';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOfflineMode, setIsOfflineMode] = useState(true);
  
  const [appState, setAppState] = useState({
    state: 'Haryana',
    district: 'Gurugram',
    previousCrop: '',
    seedBrand: '',
    fertilizer: ''
  });

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const storedLang = await AsyncStorage.getItem('@language');
        if (storedLang) {
          setCurrentLanguage(storedLang);
        }
      } catch (error) {
        console.error('Failed to load language', error);
      }
    };
    loadLanguage();
  }, []);

  const toggleLanguage = async (lang) => {
    try {
      setCurrentLanguage(lang);
      await AsyncStorage.setItem('@language', lang);
    } catch (error) {
      console.error('Failed to save language', error);
    }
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
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
