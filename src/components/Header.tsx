import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getUser } from '../services/userAPI';
import Carregando from './carregando';

function Header() {
  const [user, setUser] = useState({ name: '' });
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    async function usar() {
      setIsLoading(true);
      const usuario = await getUser();
      setIsLoading(false);
      setUser(usuario);
    }
    usar();
  }, []);
  return (
    <div>
      {
      isLoading
        ? <Carregando />
        : (
          <header
            data-testid="header-component"

          >
            <p data-testid="header-user-name">{ user?.name }</p>
            <div>
              <NavLink to="search" data-testid="link-to-search">pesquisar</NavLink>
              <NavLink to="favorites" data-testid="link-to-favorites">favorito</NavLink>
              <NavLink to="profile" data-testid="link-to-profile">perfil</NavLink>
            </div>
          </header>

        )
    }
    </div>
  );
}
export default Header;
