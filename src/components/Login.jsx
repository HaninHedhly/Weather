import React, { useState } from 'react'; //hook pour gérer les valeurs tapées dans les champs 
import { useAuth } from '../auth/Auth';
import { useNavigate } from 'react-router-dom'; //rediriger l’utilisateur vers une autre page après connexion
import '../styles/Login.css'; 

function Login() {
  const [username, setUsername] = useState(''); //états pour stocker l'input of user
  const [password, setPassword] = useState('');
  const { login } = useAuth(); // ce hook donne accès à la fonction login()
  const navigate = useNavigate(); // permet de changer de page 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate('/weather');
    } else {
      alert('Invalid , Use "hanin" and "passs"');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;