import { View, Text, StyleSheet, TouchableOpacity, Image, Modal, Dimensions } from 'react-native';
import { usePlayerStore } from '../../src/store/playerStore';
import { globalStyles, colors } from '../../src/theme';
import { Play, Pause, ChevronDown, MoreHorizontal, Heart, SkipBack, SkipForward, Send } from 'lucide-react-native';
import TrackPlayer, { useProgress } from 'react-native-track-player';
import { GestureHandlerRootView, PanGestureHandler } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, runOnJS } from 'react-native-reanimated';

const { height, width } = Dimensions.get('window');

export default function PlayerOverlay() {
  const { currentTrack, isPlaying, isPlayerModalVisible, setPlayerModalVisible, togglePlayPause, nextTrack, prevTrack } = usePlayerStore();
  const progress = useProgress();

  const handlePlayPause = async () => {
    togglePlayPause();
    if (isPlaying) {
      await TrackPlayer.pause();
    } else {
      await TrackPlayer.play();
    }
  };

  const handleNext = async () => {
    nextTrack();
    await TrackPlayer.skipToNext().catch(() => {});
  };

  const handlePrev = async () => {
    prevTrack();
    await TrackPlayer.skipToPrevious().catch(() => {});
  };

  const handleSeek = (percentage: number) => {
    const seekTo = (percentage / 100) * progress.duration;
    TrackPlayer.seekTo(seekTo);
  };

  // Mini Player
  if (!currentTrack) return null;

  return (
    <>
      {/* Persistent Mini Player */}
      <TouchableOpacity
        style={styles.miniPlayerContainer}
        activeOpacity={0.9}
        onPress={() => setPlayerModalVisible(true)}
      >
        <Image source={{ uri: currentTrack.artwork }} style={styles.miniArtwork} />
        <View style={styles.miniInfo}>
          <Text style={styles.miniTitle} numberOfLines={1}>{currentTrack.title}</Text>
          <Text style={styles.miniArtist} numberOfLines={1}>{currentTrack.artist}</Text>
        </View>
        <TouchableOpacity style={styles.miniPlayBtn} onPress={handlePlayPause}>
          {isPlaying ? <Pause size={24} color={colors.background} fill={colors.background} /> : <Play size={24} color={colors.background} fill={colors.background} />}
        </TouchableOpacity>
      </TouchableOpacity>

      {/* Fullscreen Player Modal */}
      <Modal
        visible={isPlayerModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setPlayerModalVisible(false)}
      >
        <View style={styles.fullContainer}>
          {/* Header */}
          <View style={styles.fullHeader}>
            <TouchableOpacity onPress={() => setPlayerModalVisible(false)} style={styles.iconBtn}>
              <ChevronDown size={28} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <MoreHorizontal size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Artwork */}
          <View style={styles.artworkContainer}>
            <Image source={{ uri: currentTrack.artwork }} style={styles.fullArtwork} />
          </View>

          {/* Info */}
          <View style={styles.infoRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.fullTitle} numberOfLines={1}>{currentTrack.title}</Text>
              <Text style={styles.fullArtist} numberOfLines={1}>{currentTrack.artist}</Text>
            </View>
            <TouchableOpacity>
              <Heart size={28} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Waveform Scrubber (Mock Implementation for Phase 1) */}
          <View style={styles.waveformContainer}>
            <GestureHandlerRootView>
              <PanGestureHandler
                onGestureEvent={(e) => {
                  const percent = Math.min(Math.max((e.nativeEvent.x / (width - 48)) * 100, 0), 100);
                  runOnJS(handleSeek)(percent);
                }}
              >
                <Animated.View style={styles.waveformInner}>
                  {currentTrack.peaks.map((peak, index) => {
                    const playedRatio = progress.duration > 0 ? progress.position / progress.duration : 0;
                    const isPlayed = (index / currentTrack.peaks.length) <= playedRatio;
                    return (
                      <View
                        key={index}
                        style={[
                          styles.peak,
                          {
                            height: Math.max(4, peak * 40),
                            backgroundColor: isPlayed ? colors.waveformPlayed : colors.waveformUnplayed
                          }
                        ]}
                      />
                    );
                  })}
                </Animated.View>
              </PanGestureHandler>
            </GestureHandlerRootView>
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{new Date(progress.position * 1000).toISOString().substr(14, 5)}</Text>
            <Text style={styles.timeText}>{new Date(progress.duration * 1000).toISOString().substr(14, 5)}</Text>
          </View>

          {/* Core Controls */}
          <View style={styles.controlsRow}>
            <TouchableOpacity onPress={handlePrev}>
              <SkipBack size={40} color={colors.text} fill={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.mainPlayBtn} onPress={handlePlayPause}>
              {isPlaying ?
                <Pause size={40} color={colors.background} fill={colors.background} /> :
                <Play size={40} color={colors.background} fill={colors.background} />
              }
            </TouchableOpacity>

            <TouchableOpacity onPress={handleNext}>
              <SkipForward size={40} color={colors.text} fill={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Comments Tray Hint (Phase 1 placeholder) */}
          <View style={styles.commentTray}>
             <Text style={styles.commentHint}>Add a note at {new Date(progress.position * 1000).toISOString().substr(14, 5)}...</Text>
             <TouchableOpacity style={styles.sendBtn}>
               <Send size={16} color={colors.background} />
             </TouchableOpacity>
          </View>

        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  miniPlayerContainer: {
    position: 'absolute',
    bottom: 60, // Above tab bar
    left: 8,
    right: 8,
    height: 56,
    backgroundColor: '#1C1C1E', // Slightly lighter than black to contrast
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  miniArtwork: {
    width: 40,
    height: 40,
    borderRadius: 6,
  },
  miniInfo: {
    flex: 1,
    marginLeft: 12,
  },
  miniTitle: {
    ...globalStyles.textBold,
    fontSize: 14,
  },
  miniArtist: {
    ...globalStyles.textMuted,
    fontSize: 12,
  },
  miniPlayBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  fullContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 20,
  },
  fullHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  iconBtn: {
    padding: 8,
  },
  artworkContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  fullArtwork: {
    width: width - 48,
    height: width - 48,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  fullTitle: {
    ...globalStyles.textBold,
    fontSize: 24,
    marginBottom: 4,
  },
  fullArtist: {
    ...globalStyles.textMuted,
    fontSize: 18,
  },
  waveformContainer: {
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  waveformInner: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    width: '100%',
    gap: 2,
  },
  peak: {
    flex: 1,
    borderRadius: 2,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  timeText: {
    ...globalStyles.textMuted,
    fontSize: 12,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 48,
  },
  mainPlayBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  commentTray: {
    marginHorizontal: 24,
    backgroundColor: colors.border,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  commentHint: {
    ...globalStyles.textMuted,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: colors.accent,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
