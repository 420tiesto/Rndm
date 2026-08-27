import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { globalStyles, colors } from '../../src/theme';
import { MOCK_TRACKS } from '../../src/mockData';
import { usePlayerStore } from '../../src/store/playerStore';
import { loadTrackIntoPlayer } from '../../src/services/playbackService';
import { Heart, MessageCircle, Repeat } from 'lucide-react-native';

export default function FeedScreen() {
  const { setQueue, playTrack } = usePlayerStore();

  const handlePlayTrack = async (track: any) => {
    setQueue(MOCK_TRACKS);
    playTrack(track);
    await loadTrackIntoPlayer(track);
  };

  const renderFeedItem = ({ item }: { item: any }) => (
    <View style={styles.feedCard}>
      <View style={styles.feedHeader}>
        <Image source={{ uri: item.artwork }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.userName}>{item.artist} <Text style={styles.actionText}>posted a track</Text></Text>
          <Text style={styles.timeText}>2 hours ago</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.trackContainer} onPress={() => handlePlayTrack(item)}>
        <Image source={{ uri: item.artwork }} style={styles.trackArtwork} />
        <View style={styles.trackInfo}>
          <Text style={styles.trackTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.trackArtist} numberOfLines={1}>{item.artist}</Text>
        </View>
        {/* Mock inline waveform for Phase 1 visual */}
        <View style={styles.mockWaveform}>
          {item.peaks.slice(0, 30).map((peak: number, index: number) => (
            <View
              key={index}
              style={[
                styles.mockPeak,
                { height: Math.max(4, peak * 24), opacity: 0.7 }
              ]}
            />
          ))}
        </View>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Heart size={20} color={colors.text} />
          <Text style={styles.actionLabel}>{item.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <MessageCircle size={20} color={colors.text} />
          <Text style={styles.actionLabel}>12</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Repeat size={20} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.header}>Activity</Text>
      <FlatList
        data={MOCK_TRACKS}
        keyExtractor={(item) => item.id}
        renderItem={renderFeedItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 100, // For mini player
  },
  feedCard: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.border,
  },
  headerText: {
    marginLeft: 10,
  },
  userName: {
    ...globalStyles.textBold,
    fontSize: 14,
  },
  actionText: {
    ...globalStyles.textMuted,
    fontWeight: '400',
  },
  timeText: {
    ...globalStyles.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  trackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.border,
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
  },
  trackArtwork: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  trackInfo: {
    flex: 1,
    marginLeft: 12,
  },
  trackTitle: {
    ...globalStyles.textBold,
    fontSize: 14,
  },
  trackArtist: {
    ...globalStyles.textMuted,
    fontSize: 12,
  },
  mockWaveform: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
    width: 80,
    gap: 2,
  },
  mockPeak: {
    width: 2,
    backgroundColor: colors.textMuted,
    borderRadius: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 24,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    ...globalStyles.textBase,
    fontSize: 14,
  },
});
