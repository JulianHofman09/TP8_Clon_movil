import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONT } from '../constants/theme';

export default function ProfileHeader({ user }) {
  const [following, setFollowing] = useState(false);

  return (
    <View style={styles.container}>
      {/* Avatar + stats */}
      <View style={styles.topRow}>
        <Image
          source={{ uri: user.avatar }}
          style={styles.avatar}
        />
        <View style={styles.stats}>
          <Stat label="Publicaciones" value={user.postsCount} />
          <Stat label="Seguidores" value={user.followers} />
          <Stat label="Seguidos" value={user.following} />
        </View>
      </View>

      {/* Nombre y bio */}
      <Text style={styles.name}>{user.name}</Text>
      {user.category ? <Text style={styles.category}>{user.category}</Text> : null}
      <Text style={styles.bio}>{user.bio}</Text>
      {user.link ? (
        <Text style={styles.link}>{user.link}</Text>
      ) : null}

      {/* Botones de acción */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, following ? styles.btnFollowing : styles.btnFollow]}
          onPress={() => setFollowing((p) => !p)}
        >
          <Text style={[styles.btnText, following ? styles.btnFollowingText : styles.btnFollowText]}>
            {following ? 'Siguiendo' : 'Seguir'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnSecondary]}>
          <Text style={styles.btnText}>Mensaje</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnIcon]}>
          <Ionicons name="person-add-outline" size={16} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Tabs: Posts / Reels / Tagged */}
      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Ionicons name="grid-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="play-outline" size={22} color={COLORS.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="pricetag-outline" size={22} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>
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
  container: { backgroundColor: COLORS.background },

  /* Avatar + stats */
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingTop: 14,
  },
  avatar: {
    width: SIZES.avatarLarge,
    height: SIZES.avatarLarge,
    borderRadius: SIZES.avatarLarge / 2,
    backgroundColor: COLORS.separator,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  stats: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    marginLeft: 16,
  },
  statItem: { alignItems: 'center' },
  statValue: { fontWeight: '700', fontSize: FONT.sizeLarge, color: COLORS.text },
  statLabel: { fontSize: FONT.sizeSmall, color: COLORS.textSecondary, marginTop: 2 },

  /* Bio */
  name: {
    fontWeight: '700',
    fontSize: FONT.sizeMedium,
    color: COLORS.text,
    marginTop: 10,
    paddingHorizontal: SIZES.padding,
  },
  category: {
    fontSize: FONT.sizeSmall,
    color: COLORS.textSecondary,
    paddingHorizontal: SIZES.padding,
    marginTop: 1,
  },
  bio: {
    fontSize: FONT.sizeMedium,
    color: COLORS.text,
    paddingHorizontal: SIZES.padding,
    marginTop: 3,
    lineHeight: 19,
  },
  link: {
    fontSize: FONT.sizeMedium,
    color: COLORS.link,
    paddingHorizontal: SIZES.padding,
    marginTop: 2,
    fontWeight: '600',
  },

  /* Botones */
  actions: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    marginTop: 12,
    gap: 6,
  },
  btn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnFollow: {
    backgroundColor: COLORS.link,
    borderColor: COLORS.link,
  },
  btnFollowing: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  btnSecondary: {
    backgroundColor: COLORS.background,
  },
  btnIcon: {
    flex: 0,
    paddingHorizontal: 12,
  },
  btnText: {
    fontWeight: '600',
    fontSize: FONT.sizeMedium,
    color: COLORS.text,
  },
  btnFollowText: {
    color: COLORS.white,
  },
  btnFollowingText: {
    color: COLORS.text,
  },

  /* Tabs */
  tabs: {
    flexDirection: 'row',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: COLORS.text,
  },
});
