import { IonContent, IonLabel, IonModal } from '@ionic/react';
import queue from '../assets/white-queue-15.svg';
import close from '../assets/white-close-15.svg';
import { QueuedSong } from './QueuedSong';
import { Song } from '../data/data_layout';
import { AddSong } from './AddSong';

export function SearchModal(props: any) {
  return (
    <>
      <IonModal
        isOpen={true}
        trigger="open-modal"
        initialBreakpoint={0.17}
        breakpoints={[0.17, 0.9]}
        handleBehavior="cycle"
        className={'search-modal'}
        handle={false}
      >
        <IonContent className="ion-padding">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', padding: '39px 20px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', width: '100%' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '100px',
                  padding: '15px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                  <img src={queue} style={{ opacity: 0.81 }} />
                  <input
                    value={props.query}
                    type="text"
                    placeholder="Search your favorite song..."
                    className="search-input"
                    onChange={(e) => {
                      props.setQuery(e.target.value);
                    }}
                  />
                </div>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '100px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }}
                  onClick={() => {
                    props.setQuery('');
                  }}
                >
                  <img src={close} />
                </button>
              </div>

              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '15px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '100px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  fontSize: '14px',
                  fontWeight: 'ver(--medium-weight)',
                }}
                onClick={() => {
                  props.setQuery('');
                }}
              >
                Clear
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', width: '100%' }}>
              {props.songs.map((song: Song, index: number) => {
                return <AddSong song={song} key={index} />;
              })}
            </div>
          </div>
        </IonContent>
      </IonModal>
    </>
  );
}
