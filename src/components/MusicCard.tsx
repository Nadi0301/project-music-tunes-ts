import { useState } from 'react';
import checked_heart from '../images/checked_heart.png';
import empty_heart from '../images/empty_heart.png';

type MusicCardProps = {
  trackName: string;
  previewUrl: string;
  trackId: string
};

function MusicCard({ trackName, previewUrl, trackId }: MusicCardProps) {
  const [marcado, setMarcado] = useState(false);

  return (
    <>
      <p>
        { trackName }
      </p>
      <audio data-testid="audio-component" src={ previewUrl } controls>
        <track kind="captions" />
        O seu navegador não suporta o elemento
        {' '}
        {' '}
        <code>audio</code>
        .
      </audio>
      <label
        data-testid={ `checkbox-music-${trackId}` }
        htmlFor={ `music-${trackId}` }
      >
        {
          marcado ? (
            <img src={ checked_heart } alt="favorite" />
          ) : (
            <img src={ empty_heart } alt="favorite" />
          )
        }
        <input
          id={ `music-${trackId}` }
          type="checkbox"
          checked={ marcado }
          onChange={ () => setMarcado(!marcado) }
        />
      </label>
    </>
  );
}
export default MusicCard;
