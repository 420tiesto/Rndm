import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { globalStyles, colors } from '../../src/theme';
import { MOCK_TRACKS } from '../../src/mockData';
import { usePlayerStore } from '../../src/store/playerStore';
import { loadTrackIntoPlayer } from '../../src/services/playbackService';

export default function HomeScreen() {
  const { setQueue, playTrack } = usePlayerStore();

  const handlePlayTrack = async (track: any) => {
    setQueue(MOCK_TRACKS);
    playTrack(track);
    await loadTrackIntoPlayer(track);
  };

  const renderTrackItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} onPress={() => handlePlayTrack(item)}>
      <Image source={{ uri: item.artwork }} style={styles.artwork} />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.artist} numberOfLines={1}>{item.artist}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.header}>Good Evening</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Drops</Text>
        <FlatList
          horizontal
          data={MOCK_TRACKS}
          keyExtractor={(item) => item.id}
          renderItem={renderTrackItem}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending Now</Text>
        <FlatList
          horizontal
          data={[...MOCK_TRACKS].reverse()}
          keyExtractor={(item) => item.id}
          renderItem={renderTrackItem}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...globalStyles.textBold,
    fontSize: 18,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  listContent: {
    paddingHorizontal: 12,
  },
  card: {
    width: 140,
    marginHorizontal: 4,
  },
  artwork: {
    width: 140,
    height: 140,
    borderRadius: 8,
    backgroundColor: colors.border,
    marginBottom: 8,
  },
  title: {
    ...globalStyles.textBold,
    fontSize: 14,
    marginBottom: 2,
  },
  artist: {
    ...globalStyles.textMuted,
    fontSize: 12,
  },
});
