import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { globalStyles, colors } from '../../src/theme';
import { MOCK_TRACKS, MOCK_GENRES } from '../../src/mockData';
import { usePlayerStore } from '../../src/store/playerStore';
import { loadTrackIntoPlayer } from '../../src/services/playbackService';
import { Play } from 'lucide-react-native';

export default function DiscoveryScreen() {
  const { setQueue, playTrack } = usePlayerStore();

  const handlePlayTrack = async (track: any) => {
    setQueue(MOCK_TRACKS);
    playTrack(track);
    await loadTrackIntoPlayer(track);
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.header}>Discover</Text>

      <View style={styles.genresContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.genresContent}>
          {MOCK_GENRES.map(genre => (
            <TouchableOpacity key={genre} style={styles.genreChip}>
              <Text style={styles.genreText}>{genre}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={MOCK_TRACKS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.trackRow} onPress={() => handlePlayTrack(item)}>
            <Image source={{ uri: item.artwork }} style={styles.rowArtwork} />
            <View style={styles.rowInfo}>
              <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.rowArtist} numberOfLines={1}>{item.artist}</Text>
            </View>
            <TouchableOpacity style={styles.previewButton} onPress={() => handlePlayTrack(item)}>
              <Play size={20} color={colors.background} fill={colors.background} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  genresContainer: {
    marginBottom: 20,
  },
  genresContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  genreChip: {
    backgroundColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  genreText: {
    ...globalStyles.textBold,
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100, // padding for mini player
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  rowArtwork: {
    width: 60,
    height: 60,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  rowTitle: {
    ...globalStyles.textBold,
    fontSize: 16,
    marginBottom: 4,
  },
  rowArtist: {
    ...globalStyles.textMuted,
    fontSize: 14,
  },
  previewButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
