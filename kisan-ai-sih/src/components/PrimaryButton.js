import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Theme } from '../theme/Theme';

export const PrimaryButton = ({ title, onPress, disabled, loading, style, variant = 'primary' }) => {
  const isOutline = variant === 'outline';
  
  return (
    <TouchableOpacity
      style={[
        styles.button,
        isOutline && styles.buttonOutline,
        disabled && styles.buttonDisabled,
        style
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? Theme.colors.brand.primary : Theme.colors.text.inverse} />
      ) : (
        <Text style={[
          styles.text,
          isOutline && styles.textOutline,
          disabled && styles.textDisabled
        ]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Theme.colors.brand.primary,
    minHeight: 54, // Ensures optimal ergonomics > 48dp
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacing.lg,
    flexDirection: 'row',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Theme.colors.brand.primary,
  },
  buttonDisabled: {
    backgroundColor: Theme.colors.brand.secondary,
    borderColor: Theme.colors.brand.secondary,
  },
  text: {
    color: Theme.colors.text.inverse,
    fontSize: Theme.typography.body.fontSize,
    fontWeight: Theme.typography.h2.fontWeight, // 600
  },
  textOutline: {
    color: Theme.colors.brand.primary,
  },
  textDisabled: {
    color: Theme.colors.text.inverse,
  }
});
