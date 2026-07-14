import React from 'react';
import {
  View, Text, Image, StyleSheet, TouchableOpacity,
  FlatList, ActivityIndicator, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import ProfileHeader from '../components/ProfileHeader';
import useCatFeed from '../hooks/useCatFeed';
import { COLORS, SIZES, FONT } from '../constants/theme';

const { width } = Dimensions.get('window');
// 3 columnas con separación mínima
const GAP = 2;
const GRID_ITEM_SIZE = (width - GAP * 2) / 3;

const CAT_USER = {
  username: 'whiskers.official',
  name: 'Whiskers 🐾',
  category: 'Gato de contenido',
  avatar: 'https://cataas.com/cat?width=200&height=200&type=square',
  bio: 'Durmiendo desde 2018 😴\nExperto en cajas y ventanas 🪟\nNo me molesten antes de las 3pm',
  link: 'linktr.ee/whiskers',
  postsCount: 48,
  followers: '23.5K',
  following: 12,
};

export default function ProfileScreen({ navigation }) {
  const { posts, loading } = useCatFeed(18);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar style="dark" />

      {/* Top bar con handle y acciones */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.handle}>{CAT_USER.username}</Text>
        <View style={styles.topBarRight}>
          <Ionicons name="add-circle-outline" size={26} color={COLORS.text} style={{ marginRight: 14 }} />
          <Ionicons name="menu-outline" size={26} color={COLORS.text} />
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.text} />
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          numColumns={3}
          ListHeaderComponent={<ProfileHeader user={CAT_USER} />}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.gridItem}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('PostDetail', { post: item })}
            >
              <Image source={{ uri: item.image }} style={styles.gridImage} />
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={{ height: GAP }} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  /* Top bar */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: { padding: 2 },
  handle: { fontWeight: '700', fontSize: 17, color: COLORS.text },
  topBarRight: { flexDirection: 'row', alignItems: 'center' },

  /* Grid */
  listContent: { paddingBottom: 32 },
  gridItem: { width: GRID_ITEM_SIZE, height: GRID_ITEM_SIZE, marginHorizontal: GAP / 2 },
  gridImage: { width: '100%', height: '100%', backgroundColor: COLORS.separator },
});
