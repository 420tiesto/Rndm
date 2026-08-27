import { StyleSheet } from 'react-native';

export const colors = {
  background: '#000000', // Pure OLED Black
  text: '#FFFFFF',
  textMuted: '#888888',
  textDark: '#262626',
  accent: '#FFFFFF',
  border: '#1A1A1A',
  waveformPlayed: '#FFFFFF',
  waveformUnplayed: '#262626',
  overlay: 'rgba(0,0,0,0.8)',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  textBase: {
    color: colors.text,
    fontFamily: 'System',
  },
  textBold: {
    color: colors.text,
    fontFamily: 'System',
    fontWeight: '700',
  },
  textMuted: {
    color: colors.textMuted,
    fontFamily: 'System',
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});
