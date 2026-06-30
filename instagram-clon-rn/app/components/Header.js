import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function Header({ title = 'Instagram' }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>{title}</Text>
      <View style={styles.icons}>
        <Ionicons name="heart-outline" size={SIZES.iconSize} color={COLORS.iconGray} style={styles.icon} />
        <Ionicons name="paper-plane-outline" size={SIZES.iconSize} color={COLORS.iconGray} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  logo: { fontSize: 26, fontWeight: '700', fontFamily: 'System', color: COLORS.text },
  icons: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginRight: 16 },
});