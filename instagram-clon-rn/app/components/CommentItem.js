import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONT, SIZES } from '../constants/theme';

export default function CommentItem({ comment }) {
  return (
    <View style={styles.row}>
      <Text style={styles.text}>
        <Text style={styles.username}>{comment.user} </Text>
        {comment.text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: SIZES.padding, paddingVertical: 6 },
  username: { fontWeight: '600', color: COLORS.text },
  text: { fontSize: FONT.sizeMedium, color: COLORS.text },
});