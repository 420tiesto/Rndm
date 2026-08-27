import TrackPlayer, { AppKilledPlaybackBehavior, Capability, Event, State } from 'react-native-track-player';
import { Track } from '../mockData';
import { usePlayerStore } from '../store/playerStore';
import { audioStreamService } from './AudioStreamService';

export async function setupTrackPlayer() {
  let isSetup = false;
  try {
    await TrackPlayer.getCurrentTrack();
    isSetup = true;
  } catch {
    await TrackPlayer.setupPlayer();
    await TrackPlayer.updateOptions({
      android: {
        appKilledPlaybackBehavior: AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification,
      },
      capabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.SkipToNext,
        Capability.SkipToPrevious,
        Capability.SeekTo,
      ],
      compactCapabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.SkipToNext,
      ],
      progressUpdateEventInterval: 1,
    });
    isSetup = true;
  }
  return isSetup;
}

export async function loadTrackIntoPlayer(track: Track) {
  // Use the modular architecture to resolve the URL
  const resolvedUrl = await audioStreamService.resolveUrl(track.id, track.url);

  await TrackPlayer.reset();
  await TrackPlayer.add({
    id: track.id,
    url: resolvedUrl,
    title: track.title,
    artist: track.artist,
    artwork: track.artwork,
  });
  await TrackPlayer.play();
}

export const PlaybackService = async function() {
  TrackPlayer.addEventListener(Event.RemotePlay, () => {
    TrackPlayer.play();
    usePlayerStore.getState().resume();
  });

  TrackPlayer.addEventListener(Event.RemotePause, () => {
    TrackPlayer.pause();
    usePlayerStore.getState().pause();
  });

  TrackPlayer.addEventListener(Event.RemoteNext, () => {
    usePlayerStore.getState().nextTrack();
    TrackPlayer.skipToNext();
  });

  TrackPlayer.addEventListener(Event.RemotePrevious, () => {
    usePlayerStore.getState().prevTrack();
    TrackPlayer.skipToPrevious();
  });

  TrackPlayer.addEventListener(Event.PlaybackState, (event) => {
    if (event.state === State.Ended) {
      // Auto play next track when one finishes
      usePlayerStore.getState().nextTrack();
    }
  });
};
