import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import getMusics from '../services/musicsAPI';
import { AlbumType, SongType } from '../types';
import MusicCard from './MusicCard';

function Album() {
  const [carrengando, setCarregando] = useState(false);
  const { id } = useParams();
  const [listaMusica, setListaMusica] = useState<[AlbumType, ...SongType[]]>();

  useEffect(() => {
    async function getMusicsApi() {
      setCarregando(true);
      const musics = await getMusics(String(id));
      console.log(musics);
      setListaMusica(musics);
      setCarregando(false);
    }

    getMusicsApi();
  }, [id]);

  return (
    <div>
      {
        carrengando ? (<div>Carregando... </div>) : (
          listaMusica && (
            <div>
              <p data-testid="artist-name">
                {listaMusica[0].artistName}
              </p>
              <p data-testid="album-name">
                {listaMusica[0].collectionName}
              </p>

              {
                listaMusica.map((musica, index) => {
                  if (index > 0) {
                    return (
                      <MusicCard
                        key={ 'trackId' in musica ? musica.trackId : musica.collectionId }
                        trackName={ 'trackName' in musica ? musica.trackName : '' }
                        previewUrl={ 'previewUrl' in musica ? musica.previewUrl : '' }
                        trackId={ 'trackId' in musica ? String(musica.trackId) : '' }
                      />
                    );
                  }
                  return null;
                })
              }
            </div>
          )
        )
      }
    </div>
  );
}
export default Album;
