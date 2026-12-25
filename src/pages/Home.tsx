import { IonContent, IonPage } from '@ionic/react';
import { Song, spotify_data } from '../data/data_layout';
import { QueuedSong } from '../components/QueuedSong';
import { SearchModal } from '../components/SearchModal';

const Home: React.FC = () => {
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
