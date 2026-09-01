import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from '../theme/Theme';
import { Mic } from 'lucide-react-native';

export const CustomInput = ({ value, onChangeText, placeholder, iconName, onIconPress }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, isFocused && styles.focusedContainer]}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Theme.colors.text.secondary}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        accessibilityLabel={placeholder}
        accessibilityHint={`Enter ${placeholder}`}
      />
      {iconName === 'Mic' && (
        <TouchableOpacity 
          style={styles.iconContainer} 
          onPress={onIconPress}
          accessibilityRole="button"
          accessibilityLabel="Voice Input"
          accessibilityHint="Use voice to fill this field"
        >
          <Mic color={isFocused ? Theme.colors.brand.primary : Theme.colors.text.secondary} size={24} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.text.secondary,
    minHeight: Theme.touchTarget.minHeight,
    marginBottom: Theme.spacing.md,
    backgroundColor: Theme.colors.surface.card,
  },
  focusedContainer: {
    borderBottomColor: Theme.colors.brand.primary,
    borderBottomWidth: 2,
  },
  input: {
    flex: 1,
    height: Theme.touchTarget.minHeight,
    fontSize: Theme.typography.body.fontSize,
    color: Theme.colors.text.primary,
    paddingHorizontal: Theme.spacing.xs,
  },
  iconContainer: {
    minHeight: Theme.touchTarget.minHeight,
    minWidth: Theme.touchTarget.minWidth,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
