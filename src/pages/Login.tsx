import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../services/userAPI';
import Carregando from '../components/carregando';

function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { target } = event;
    const { value } = target;
    setName(value);
  };
  const desabilitabtn = () => {
    return name.length >= 3;
  };
  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsLoading(true);
    await createUser({ name });
    navigate('/search');
  };

  return (
    <div>
      {
      isLoading
        ? <Carregando />
        : (
          <form>
            <label>
              <input
                type="text"
                data-testid="login-name-input"
                onChange={ handleChange }
              />

            </label>
            <button
              disabled={ !desabilitabtn() }
              onClick={ handleClick }
              data-testid="login-submit-button"
            >
              Entrar

            </button>
          </form>)
}

    </div>
  );
}

export default Login;
