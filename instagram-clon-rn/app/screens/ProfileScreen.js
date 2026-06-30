import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import ProfileHeader from '../components/ProfileHeader';
import useCatFeed from '../components/hooks/useCatFeed';
import { COLORS, SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');
const GRID_ITEM_SIZE = (width - SIZES.gridGap * 2) / 3;

const CURRENT_USER = {
  name: 'Juan Pérez',
  avatar: 'https://cataas.com/cat?width=200&height=200',
  bio: 'Estudiante de React Native 🐱\nProyecto final - Clon de Instagram',
  postsCount: 12,
  followers: '1.2K',
  following: 245,
};

export default function ProfileScreen({ navigation }) {
  const { posts, loading } = useCatFeed(12);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.text} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />
      <View style={styles.topBar}>
        <Text style={styles.handle}>juan.perez</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        ListHeaderComponent={<ProfileHeader user={CURRENT_USER} />}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.gridItem} onPress={() => navigation.navigate('PostDetail', { post: item })}>
            <Image source={{ uri: item.image }} style={styles.gridImage} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topBar: { paddingHorizontal: SIZES.padding, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  handle: { fontWeight: '700', fontSize: 18 },
  listContent: { paddingBottom: 24 },
  gridItem: { width: GRID_ITEM_SIZE, height: GRID_ITEM_SIZE, margin: SIZES.gridGap / 2 },
  gridImage: { width: '100%', height: '100%', backgroundColor: COLORS.separator },
});