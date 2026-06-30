import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import ActionBar from '../components/ActionBar';
import CommentItem from '../components/CommentItem';
import { COLORS, SIZES, FONT } from '../constants/theme';

export default function PostDetailScreen({ route, navigation }) {
  const { post } = route.params;

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const ListHeader = () => (
    <View>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Publicación</Text>
        <View style={{ width: 24 }} />
      </View>

      <TouchableOpacity style={styles.userRow} onPress={() => navigation.navigate('Profile')}>
        <Avatar uri={post.avatar} size={SIZES.avatarSmall} />
        <Text style={styles.username}>{post.username}</Text>
      </TouchableOpacity>

      <Image source={{ uri: post.image }} style={styles.image} />

      <ActionBar liked={liked} onLikePress={handleLike} onCommentPress={() => {}} onSharePress={() => {}} />

      <View style={styles.info}>
        <Text style={styles.likes}>{likeCount.toLocaleString('es-AR')} Me gusta</Text>
        <Text style={styles.caption}>
          <Text style={styles.username}>{post.username} </Text>
          {post.caption}
        </Text>
        <Text style={styles.date}>{post.createdAt}</Text>
      </View>

      <Text style={styles.commentsTitle}>Comentarios</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <FlatList
        data={post.comments}
        keyExtractor={(item, index) => `${item.user}-${index}`}
        renderItem={({ item }) => <CommentItem comment={item} />}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  listContent: { paddingBottom: 24 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SIZES.padding, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  headerTitle: { fontWeight: '600', fontSize: FONT.sizeLarge },
  userRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SIZES.padding, paddingVertical: 10 },
  username: { fontWeight: '600', marginLeft: 8, fontSize: FONT.sizeMedium, color: COLORS.text },
  image: { width: '100%', aspectRatio: 1, backgroundColor: COLORS.separator },
  info: { paddingHorizontal: SIZES.padding, paddingTop: 8 },
  likes: { fontWeight: '600', marginBottom: 4 },
  caption: { fontSize: FONT.sizeMedium, color: COLORS.text, marginBottom: 4 },
  date: { fontSize: FONT.sizeSmall, color: COLORS.textSecondary, marginBottom: 8 },
  commentsTitle: { fontWeight: '600', paddingHorizontal: SIZES.padding, paddingTop: 8, paddingBottom: 4, color: COLORS.text },
});