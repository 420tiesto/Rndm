export interface AudioStreamProvider {
  resolveStreamUrl(trackId: string, fallbackUrl: string): Promise<string>;
  registerPeer?(trackId: string): void;
}

export class StandardAudioProvider implements AudioStreamProvider {
  async resolveStreamUrl(trackId: string, fallbackUrl: string): Promise<string> {
    // Phase 1: returns the direct CDN / Firebase Storage stream URL
    return fallbackUrl;
  }
}

// Scaffold placeholder for Phase 2:
export class P2PWebRTCProvider implements AudioStreamProvider {
  async resolveStreamUrl(trackId: string, fallbackUrl: string): Promise<string> {
    // Future: Query Firebase Realtime DB for active peers, establish WebRTC DataChannel,
    // fetch audio chunks into local buffer, and feed to local loopback server.
    return fallbackUrl;
  }
}

// Service to get the active provider
class AudioStreamService {
  private provider: AudioStreamProvider;

  constructor() {
    this.provider = new StandardAudioProvider();
  }

  setProvider(provider: AudioStreamProvider) {
    this.provider = provider;
  }

  async resolveUrl(trackId: string, fallbackUrl: string): Promise<string> {
    return this.provider.resolveStreamUrl(trackId, fallbackUrl);
  }
}

export const audioStreamService = new AudioStreamService();
