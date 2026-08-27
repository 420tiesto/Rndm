import { useEffect } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Stack, Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { colors } from '../src/theme';
import { setupTrackPlayer, PlaybackService } from '../src/services/playbackService';
import PlayerOverlay from '../src/components/PlayerOverlay';
import TrackPlayer from 'react-native-track-player';

TrackPlayer.registerPlaybackService(() => PlaybackService);
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    async function init() {
      await setupTrackPlayer();
      await SplashScreen.hideAsync();
    }
    init();
  }, []);

  return (
    <View style={styles.container}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <PlayerOverlay />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
