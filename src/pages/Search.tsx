import { useState } from 'react';
import { Link } from 'react-router-dom';
import searchAlbumsAPI from '../services/searchAlbumsAPI';
import Carregando from '../components/carregando';
import { AlbumType } from '../types';

function Search() {
  const [nomeArtista, setNomeArtista] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [albuns, setAlbuns] = useState<AlbumType[]>([]);
  const [nomeArtistaDois, setNomeArtistaDois] = useState('');
  console.log(albuns);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    const { target } = event;
    const { value } = target;
    setNomeArtista(value);
  };

  const albumMusica = async () => {
    setNomeArtistaDois(nomeArtista);
    setNomeArtista('');
    setIsLoading(true);
    const arrayAlbuns = await searchAlbumsAPI(nomeArtista);
    setIsLoading(false);
    setAlbuns(arrayAlbuns);
  };
  const desabilitaButon = () => {
    return nomeArtista.length >= 2;
  };
  return (
    <div>
      {
        isLoading
          ? <Carregando />
          : (
            <>
              <form>
                <input
                  type="text"
                  onChange={ handleChange }
                  data-testid="search-artist-input"
                  value={ nomeArtista }
                />
                <button
                  disabled={ !desabilitaButon() }
                  data-testid="search-artist-button"
                  onClick={ albumMusica }
                >
                  Pesquisar

                </button>
              </form>
              <div>

                {albuns.length === 0
                  ? <p>Nenhum álbum foi encontrado</p>
                  : (
                    <div>
                      <p>{`Resultado de álbuns de: ${nomeArtistaDois}`}</p>
                      {
                        albuns.map((cadAlbum) => (
                          <Link
                            key={ `${cadAlbum.artistId}-${cadAlbum.artworkUrl100}` }
                            to={ `/album/${cadAlbum.collectionId}` }
                            data-testid={ `link-to-album-${cadAlbum.collectionId}` }
                          >
                            <div>
                              <img
                                src={ cadAlbum.artworkUrl100 }
                                alt={ cadAlbum.collectionName }
                              />
                              <h4>{cadAlbum.collectionName}</h4>
                            </div>
                          </Link>
                        ))
                      }
                    </div>
                  )}
              </div>
            </>
          )
      }
    </div>
  );
}
export default Search;
