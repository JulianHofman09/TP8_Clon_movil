import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function ActionBar({ liked, onLikePress, onCommentPress, onSharePress }) {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <TouchableOpacity onPress={onLikePress} style={styles.icon}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={SIZES.iconSize} color={liked ? COLORS.like : COLORS.iconGray} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onCommentPress} style={styles.icon}>
          <Ionicons name="chatbubble-outline" size={SIZES.iconSize} color={COLORS.iconGray} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onSharePress} style={styles.icon}>
          <Ionicons name="paper-plane-outline" size={SIZES.iconSize} color={COLORS.iconGray} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity>
        <Ionicons name="bookmark-outline" size={SIZES.iconSize} color={COLORS.iconGray} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SIZES.padding, paddingTop: 8 },
  left: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginRight: 14 },
});