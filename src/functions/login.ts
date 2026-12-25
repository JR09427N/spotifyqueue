import { SpotifyApi } from '@spotify/web-api-ts-sdk';

export const CLIENT_ID = '2937f25cdf7b48a5a957fdf80d0e8fb2';
export const REDIRECT_URI = 'https://spotifyqueue-d3098.web.app'; // Must match Dashboard exactly
export const SCOPES = ['user-read-private', 'user-read-email', 'user-top-read'];

export const handleLogin = async () => {
  // Triggers the PKCE OAuth redirect and returns an authenticated SDK instance
  const spotify = SpotifyApi.withUserAuthorization(CLIENT_ID, REDIRECT_URI, SCOPES);
  return spotify;
  //   setSdk(spotify);
};
