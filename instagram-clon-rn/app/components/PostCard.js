import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Avatar from './Avatar';
import ActionBar from './ActionBar';
import { COLORS, SIZES, FONT } from '../constants/theme';

export default function PostCard({ post, onPress }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Avatar uri={post.avatar} size={SIZES.avatarSmall} />
          <View style={styles.headerText}>
            <Text style={styles.username}>{post.username}</Text>
            <Text style={styles.location}>{post.location}</Text>
          </View>
        </View>
        <Text style={styles.moreIcon}>•••</Text>
      </View>

      <TouchableOpacity activeOpacity={0.95} onPress={() => onPress(post)}>
        <Image source={{ uri: post.image }} style={styles.image} />
      </TouchableOpacity>

      <ActionBar liked={liked} onLikePress={handleLike} onCommentPress={() => onPress(post)} onSharePress={() => {}} />

      <View style={styles.footer}>
        <Text style={styles.likes}>{likeCount.toLocaleString('es-AR')} Me gusta</Text>
        <Text style={styles.caption}>
          <Text style={styles.username}>{post.username} </Text>
          {post.caption}
        </Text>
        {post.comments?.length > 0 && (
          <TouchableOpacity onPress={() => onPress(post)}>
            <Text style={styles.viewComments}>Ver los {post.comments.length} comentarios</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: SIZES.padding, paddingVertical: 8 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerText: { marginLeft: 8 },
  username: { fontWeight: '600', fontSize: FONT.sizeMedium, color: COLORS.text },
  location: { fontSize: FONT.sizeSmall, color: COLORS.textSecondary },
  moreIcon: { color: COLORS.text, fontSize: 16 },
  image: { width: '100%', aspectRatio: 1, backgroundColor: COLORS.separator },
  footer: { paddingHorizontal: SIZES.padding, paddingTop: 6 },
  likes: { fontWeight: '600', fontSize: FONT.sizeMedium, marginBottom: 2 },
  caption: { fontSize: FONT.sizeMedium, color: COLORS.text, marginBottom: 2 },
  viewComments: { color: COLORS.textSecondary, fontSize: FONT.sizeSmall, marginTop: 2 },
});