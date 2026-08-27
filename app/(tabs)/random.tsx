import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import PagerView from 'react-native-pager-view';
import { MOCK_TRACKS } from '../../src/mockData';
import { globalStyles, colors } from '../../src/theme';
import { usePlayerStore } from '../../src/store/playerStore';
import { loadTrackIntoPlayer } from '../../src/services/playbackService';
import { Play } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');
const ITEM_HEIGHT = height - 60; // Approximate minus tab bar

export default function RandomScreen() {
  const { playTrack, setQueue } = usePlayerStore();

  const handlePageSelected = async (e: any) => {
    const index = e.nativeEvent.position;
    const track = MOCK_TRACKS[index];
    setQueue(MOCK_TRACKS);
    playTrack(track);
    await loadTrackIntoPlayer(track);
  };

  return (
    <View style={globalStyles.container}>
      <PagerView
        style={styles.pagerView}
        initialPage={0}
        orientation="vertical"
        onPageSelected={handlePageSelected}
      >
        {MOCK_TRACKS.map((track) => (
          <View key={track.id} style={styles.page}>
            <Image
              source={{ uri: track.artwork }}
              style={StyleSheet.absoluteFill}
              blurRadius={40}
            />
            <View style={styles.overlay} />

            <View style={styles.content}>
              <Image source={{ uri: track.artwork }} style={styles.artwork} />

              <View style={styles.infoContainer}>
                <Text style={styles.title} numberOfLines={2}>{track.title}</Text>
                <Text style={styles.artist}>{track.artist}</Text>

                <View style={styles.tagContainer}>
                  <View style={styles.tag}>
                    <Text style={styles.tagText}>{track.genre}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={styles.playButton}>
                <Play size={32} color={colors.background} fill={colors.background} />
              </TouchableOpacity>
            </View>

            <View style={styles.swipeHint}>
              <Text style={styles.swipeText}>Swipe up for next drop</Text>
            </View>
          </View>
        ))}
      </PagerView>
    </View>
  );
}

const styles = StyleSheet.create({
  pagerView: {
    flex: 1,
  },
  page: {
    width,
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  content: {
    alignItems: 'center',
    padding: 24,
    width: '100%',
  },
  artwork: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 16,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    ...globalStyles.textBold,
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 8,
  },
  artist: {
    ...globalStyles.textMuted,
    fontSize: 18,
    marginBottom: 16,
  },
  tagContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  tagText: {
    ...globalStyles.textBase,
    fontSize: 12,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeHint: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
  },
  swipeText: {
    ...globalStyles.textMuted,
    fontSize: 14,
    opacity: 0.7,
  },
});
