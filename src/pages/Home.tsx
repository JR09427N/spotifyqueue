import { IonContent, IonPage } from '@ionic/react';
import { Song, spotify_data } from '../data/data_layout';
import { QueuedSong } from '../components/QueuedSong';
import { SearchModal } from '../components/SearchModal';
import { useEffect, useState } from 'react';
import { searchSongs, SimpleSong } from '../functions/spotify';
import { useDebounce } from '../functions/debounce';

const Home: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const debouncedQuery = useDebounce(query, 400);
  const [result, setResult] = useState<SimpleSong[]>([]);

  useEffect(() => {
    // Skip searching on empty input
    if (!debouncedQuery.trim()) return;

    async function getSongs() {
      console.log('Searching for:', debouncedQuery);
      const result = await searchSongs(debouncedQuery);
      console.log('result:', result);
      setResult(result);
    }

    getSongs();
  }, [debouncedQuery]);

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

        <SearchModal songs={result} setQuery={setQuery} query={query} />
      </IonContent>
    </IonPage>
  );
};

export default Home;
