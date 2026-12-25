import { SpotifyApi } from '@spotify/web-api-ts-sdk';

const sdk = SpotifyApi.withClientCredentials('2937f25cdf7b48a5a957fdf80d0e8fb2', 'b0975b14e1894b86b6ae1c92e52faeb0');

export type SimpleSong = { id: string; title: string; artist: string; cover: string };

export async function searchSongs(query: string): Promise<SimpleSong[]> {
  if (!query.trim()) return [];
  const res = await sdk.search(query, ['track'], undefined, 10);
  return res.tracks.items.map((t) => ({
    id: t.id,
    title: t.name,
    artist: t.artists.map((a) => a.name).join(', '),
    cover: t.album.images[1]?.url ?? t.album.images[0]?.url ?? '',
  }));
}
