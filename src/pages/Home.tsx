import { IonContent, IonPage } from '@ionic/react';
import { Song, spotify_data } from '../data/data_layout';
import { QueuedSong } from '../components/QueuedSong';
import { SearchModal } from '../components/SearchModal';
import { useEffect, useState } from 'react';
import { SpotifyApi, UserProfile, Track } from '@spotify/web-api-ts-sdk';
import { CLIENT_ID, REDIRECT_URI, SCOPES } from '../functions/login';

const Home: React.FC = () => {
  const [sdk, setSdk] = useState<SpotifyApi | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [topTracks, setTopTracks] = useState<Track[]>([]);

  const handleLogin = async () => {
    // Triggers the PKCE OAuth redirect and returns an authenticated SDK instance
    const spotify = SpotifyApi.withUserAuthorization(CLIENT_ID, REDIRECT_URI, SCOPES);
    setSdk(spotify);
  };

  useEffect(() => {
    // Automatically complete login if returning from Spotify's redirect URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('code') && !sdk) {
      handleLogin();
    }
  }, [sdk]);

  useEffect(() => {
    if (!sdk) return;

    const fetchSpotifyData = async () => {
      try {
        const userProfile = await sdk.currentUser.profile();
        setProfile(userProfile);

        const tracks = await sdk.currentUser.topItems('tracks', 'short_term', 5);
        console.log('tracks:', tracks);
        setTopTracks(tracks.items);
      } catch (error) {
        console.error('Spotify API Error:', error);
      }
    };

    fetchSpotifyData();
  }, [sdk]);

  if (!profile) {
    return <button onClick={handleLogin}>Connect to Spotify</button>;
  }

  return (
    <IonPage>
      <IonContent>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '26px',
            alignItems: 'start',
            padding: '80px 25px 0 20px',
          }}
        >
          <h1 style={{ fontSize: '22px', fontWeight: 'var(--bold-weight)' }}>Queue</h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', padding: '0 0 0 5px', width: '100%' }}>
            {spotify_data.map((song: Song, index: number) => {
              return <QueuedSong song={song} key={index} />;
            })}
          </div>
        </div>

        <SearchModal songs={spotify_data} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
