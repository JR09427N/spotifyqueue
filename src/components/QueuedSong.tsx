import audio from '../assets/audio-2.svg';
import trash from '../assets/white-trash-15.svg';

export function QueuedSong(props: any) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <div style={{ width: '47px', height: '47px', borderRadius: '3px', backgroundColor: '#d9d9d9' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
            <img src={audio} />
            <p style={{ fontSize: '15px', fontWeight: 'var(--semi-bold)' }}>{props.song.title}</p>
          </div>
          <p style={{ fontSize: '12px', fontWeight: 'var(--medium-weight)' }}>{props.song.singer}</p>
        </div>
      </div>

      <button>
        <img src={trash} />
      </button>
    </div>
  );
}
