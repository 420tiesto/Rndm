export interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  url: string;
  genre: string;
  peaks: number[];
  likes: number;
}

export const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'Synthwave Kid',
    artwork: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300',
    url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=neon-gaming-128925.mp3',
    genre: 'Electronic',
    peaks: Array.from({ length: 100 }, () => Math.random()),
    likes: 1245
  },
  {
    id: '2',
    title: 'Lofi Chill',
    artist: 'Study Beats',
    artwork: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&q=80&w=300&h=300',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf589.mp3?filename=lofi-study-112191.mp3',
    genre: 'Lofi',
    peaks: Array.from({ length: 100 }, () => Math.random()),
    likes: 832
  },
  {
    id: '3',
    title: 'Summer Drive',
    artist: 'Vaporwave',
    artwork: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=300&h=300',
    url: 'https://cdn.pixabay.com/download/audio/2021/11/24/audio_33dfa40237.mp3?filename=summer-walk-152722.mp3',
    genre: 'Pop',
    peaks: Array.from({ length: 100 }, () => Math.random()),
    likes: 3109
  },
  {
    id: '4',
    title: 'Deep House Vibes',
    artist: 'DJ Cloud',
    artwork: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300&h=300',
    url: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_82367d3027.mp3?filename=deep-house-113543.mp3',
    genre: 'House',
    peaks: Array.from({ length: 100 }, () => Math.random()),
    likes: 542
  }
];

export const MOCK_GENRES = ['Electronic', 'Lofi', 'Pop', 'House', 'Hip Hop', 'Rock'];

export const MOCK_COMMENTS = [
  { id: 'c1', trackId: '1', timestamp: 10, text: 'This drop is insane! 🔥' },
  { id: 'c2', trackId: '1', timestamp: 45, text: 'Love the synth here' },
  { id: 'c3', trackId: '2', timestamp: 20, text: 'Perfect study music' },
];
