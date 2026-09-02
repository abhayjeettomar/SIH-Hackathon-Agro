import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Leaf, FileText, Info } from 'lucide-react-native';
import { Theme } from '../theme/Theme';
import { useAppContext } from '../context/AppProvider';

export const TopRibbon = ({ activeTab, setActiveTab }) => {
  const { t } = useAppContext();

  const tabs = [
    { id: 'home', label: t('home'), icon: Leaf },
    { id: 'saved', label: t('savedReports'), icon: FileText },
    { id: 'about', label: t('aboutUs'), icon: Info },
  ];

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <TouchableOpacity 
              key={tab.id}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.7}
            >
              <Icon 
                color={isActive ? Theme.colors.surface.card : Theme.colors.brand.primary} 
                size={18} 
              />
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Theme.colors.surface.card,
    paddingVertical: Theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  scrollContent: {
    paddingHorizontal: Theme.spacing.md,
    gap: Theme.spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: Theme.radius.pill,
    backgroundColor: Theme.colors.background.primary,
  },
  activeTab: {
    backgroundColor: Theme.colors.brand.primary,
    ...Theme.shadows.soft,
  },
  tabText: {
    marginLeft: 8,
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.primary,
    fontWeight: '500',
  },
  activeTabText: {
    color: Theme.colors.surface.card,
    fontWeight: 'bold',
  }
});
