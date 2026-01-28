import toast, { Toaster } from 'react-hot-toast';
import { isBrowser, isIOS, isMobile } from 'react-device-detect';
import { artists2026 } from '../2026/artists';
import { ArtistType } from './page';

export enum Platforms {
  Spotify = 'Spotify',
  Soundcloud = 'Soundcloud',
  'Apple Music' = 'Apple Music',
  YouTube = 'YouTube',
}

export function artistLink(platform: Platforms, artist: string) {
  const encodedArtist = encodeURIComponent(artist);

  switch (platform) {
    case Platforms.Spotify:
      return `https://open.spotify.com/search/${encodedArtist}`;

    case Platforms.Soundcloud:
      switch (isMobile && isIOS) {
        case true:
          return `soundcloud://`;

        case false:
          return `https://soundcloud.com/search?q=${encodedArtist}`;
      }

    case Platforms['Apple Music']:
      return `https://music.apple.com/search?term=${encodedArtist}`;

    case Platforms.YouTube:
      return `https://www.youtube.com/results?search_query=${encodedArtist}`;

    default:
      return `https://open.spotify.com/search/${encodedArtist}`;
  }
}

export function randomNumber(max: number) {
  return Math.floor(Math.random() * max);
}

export function getRandomArtist(artists: ArtistType[]): ArtistType {
  const randNum = randomNumber(artists.length);

  return artists[randNum];
}

export function notifyClipboard(artist: string, platform: string) {
  return toast.success(`${artist} Copied. Opening ${platform}`, {
    position: 'bottom-center',
    duration: 20000,
    style: {
      border: '1px solid #1e293b',
      padding: '16px',
      color: '#1e293b',
      background: '#e2e8f0',
      fontSize: '16px',
      width: '400px',
      maxWidth: '80vw',
    },
  });
}

function compare(a: { name: string }, b: { name: string }) {
  if (a.name < b.name) {
    return -1;
  }
  if (a.name > b.name) {
    return 1;
  }
  return 0;
}

export const sortedArtists = artists2026.sort(compare);
