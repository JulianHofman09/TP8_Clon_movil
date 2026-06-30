import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Avatar from './Avatar';
import { COLORS, SIZES, FONT } from '../constants/theme';

export default function ProfileHeader({ user }) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Avatar uri={user.avatar} size={SIZES.avatarLarge} />
        <View style={styles.stats}>
          <Stat label="Publicaciones" value={user.postsCount} />
          <Stat label="Seguidores" value={user.followers} />
          <Stat label="Seguidos" value={user.following} />
        </View>
      </View>

      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.bio}>{user.bio}</Text>

      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editButtonText}>Editar perfil</Text>
      </TouchableOpacity>
    </View>
  );
}

function Stat({ label, value }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: SIZES.padding, paddingTop: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  stats: { flexDirection: 'row', flex: 1, justifyContent: 'space-around', marginLeft: 16 },
  statItem: { alignItems: 'center' },
  statValue: { fontWeight: '700', fontSize: FONT.sizeLarge, color: COLORS.text },
  statLabel: { fontSize: FONT.sizeSmall, color: COLORS.textSecondary },
  name: { fontWeight: '600', fontSize: FONT.sizeMedium, marginTop: 10 },
  bio: { fontSize: FONT.sizeMedium, color: COLORS.text, marginTop: 2 },
  editButton: { marginTop: 12, borderWidth: 1, borderColor: COLORS.border, borderRadius: 6, paddingVertical: 6, alignItems: 'center' },
  editButtonText: { fontWeight: '600', fontSize: FONT.sizeMedium, color: COLORS.text },
});