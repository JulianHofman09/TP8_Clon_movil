import React from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import useCatFeed from '../components/hooks/useCatFeed';
import { COLORS } from '../constants/theme';

export default function HomeScreen({ navigation }) {
  const { posts, loading, error, reload } = useCatFeed(12);

  const handleOpenPost = (post) => {
    navigation.navigate('PostDetail', { post });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <StatusBar style="dark" />
        <ActivityIndicator size="large" color={COLORS.text} />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <StatusBar style="dark" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={reload}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <Header title="Instagram" />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} onPress={handleOpenPost} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onRefresh={reload}
        refreshing={loading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  listContent: { paddingBottom: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  errorText: { color: COLORS.textSecondary, marginBottom: 12, textAlign: 'center', paddingHorizontal: 24 },
  retryButton: { backgroundColor: COLORS.link, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 6 },
  retryText: { color: COLORS.white, fontWeight: '600' },
});