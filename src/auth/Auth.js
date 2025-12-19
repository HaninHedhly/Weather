import { useState } from 'react'; //useState permet de créer une variable d’état
// une valeur qui change avec le temps 

export const useAuth = () => { // un hook  personnalisé est une fonction qui utilise d’autres hooks React 
  //pour encapsuler une logique réutilisable.
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token')); //permet de se souvenir de la session même après un rechargement de page.

  const login = (username, password) => {
    if (username === 'hanin' && password === 'passs') { // Mock credentials
      localStorage.setItem('token', 'fake-jwt-token'); // Si c’est correct :
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout };
};
//isAuthenticated → savoir si l’utilisateur est connecté ou pas
//login() → pour se connecter
//login() → pour se connecter