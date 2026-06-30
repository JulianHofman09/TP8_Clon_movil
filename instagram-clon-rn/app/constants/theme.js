// Responsabilidad: centralizar colores, tamaños y endpoints para no
// hardcodear valores sueltos en cada componente.

export const COLORS = {
  background: '#FFFFFF',
  text: '#262626',
  textSecondary: '#8E8E8E',
  border: '#DBDBDB',
  link: '#0095F6',
  like: '#ED4956',
  black: '#000000',
  white: '#FFFFFF',
  iconGray: '#262626',
  separator: '#EFEFEF',
};

export const SIZES = {
  avatarSmall: 32,
  avatarMedium: 56,
  avatarLarge: 90,
  iconSize: 24,
  padding: 12,
  gridGap: 2,
  borderRadius: 8,
};

export const FONT = {
  regular: 'System',
  bold: 'System',
  sizeSmall: 12,
  sizeMedium: 14,
  sizeLarge: 16,
  sizeXLarge: 20,
};

export const API_URL = 'https://cataas.com/api/cats';
export const CAT_IMAGE_BASE = 'https://cataas.com';