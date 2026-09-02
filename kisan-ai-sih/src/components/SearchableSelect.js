import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { Search, X, Check, ChevronDown } from 'lucide-react-native';
import { Theme } from '../theme/Theme';

export const SearchableSelect = ({ 
  label, 
  value, 
  options, 
  onSelect, 
  placeholder = "Search...",
  disabled = false 
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options;
    return options.filter(opt => 
      opt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [options, searchQuery]);

  const handleSelect = (item) => {
    onSelect(item);
    setModalVisible(false);
    setSearchQuery('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={[styles.selectorBtn, disabled && styles.disabledBtn]} 
        onPress={() => !disabled && setModalVisible(true)}
      >
        <Text style={[styles.selectorText, !value && styles.placeholderText]}>
          {value || `Select ${label}`}
        </Text>
        <ChevronDown color={Theme.colors.text.secondary} size={20} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalContainer}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select {label}</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeBtn}>
              <X color={Theme.colors.text.primary} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Search color={Theme.colors.text.secondary} size={20} />
            <TextInput 
              style={styles.searchInput}
              placeholder={placeholder}
              placeholderTextColor={Theme.colors.text.secondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>

          <FlatList 
            data={filteredOptions}
            keyExtractor={(item, index) => item + index}
            renderItem={({ item }) => (
              <TouchableOpacity 
                style={styles.optionItem}
                onPress={() => handleSelect(item)}
              >
                <Text style={[styles.optionText, value === item && styles.selectedOptionText]}>
                  {item}
                </Text>
                {value === item && <Check color={Theme.colors.brand.primary} size={20} />}
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No results found</Text>
              </View>
            }
          />
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Theme.spacing.md,
  },
  label: {
    fontSize: Theme.typography.caption.fontSize,
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.xs,
    fontWeight: '500',
  },
  selectorBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
    borderRadius: Theme.radius.sm,
    minHeight: 48,
    paddingHorizontal: Theme.spacing.md,
  },
  disabledBtn: {
    opacity: 0.5,
    backgroundColor: '#F1F5F9',
  },
  selectorText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.primary,
  },
  placeholderText: {
    color: Theme.colors.text.secondary,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: Theme.colors.background.primary,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  modalTitle: {
    fontSize: Theme.typography.h2.fontSize,
    fontWeight: 'bold',
    color: Theme.colors.text.primary,
  },
  closeBtn: {
    padding: Theme.spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    margin: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.radius.sm,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: Theme.spacing.sm,
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.primary,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
  },
  optionText: {
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.primary,
  },
  selectedOptionText: {
    fontWeight: 'bold',
    color: Theme.colors.brand.primary,
  },
  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  emptyContainer: {
    padding: Theme.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: Theme.colors.text.secondary,
    fontSize: Theme.typography.body.fontSize,
  }
});
