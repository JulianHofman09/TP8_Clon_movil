import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { SIZES, COLORS } from '../constants/theme';

export default function Avatar({ uri, size = SIZES.avatarSmall, hasStory = false }) {
  return (
    <View
      style={[
        styles.wrapper,
        hasStory && styles.storyRing,
        { width: size + (hasStory ? 6 : 0), height: size + (hasStory ? 6 : 0) },
      ]}
    >
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  storyRing: { borderWidth: 2, borderColor: COLORS.like },
});