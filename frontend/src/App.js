import React, { useState, useEffect, createContext, useContext } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import './App.css';

export const AuthContext = createContext();

const Home = () => <div><h2>Home</h2><p>Welcome to the protected Home page!</p></div>;
const About = () => <div><h2>About</h2><p>This is a secure About page. Only logged-in users can see this.</p></div>;

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [username, setUsername] = useState(() => localStorage.getItem('username'));

  const login = (token, username) => {
    setToken(token);
    setUsername(username);
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  };
  const logout = () => {
    setToken(null);
    setUsername(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };
  return (
    <AuthContext.Provider value={{ token, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

function App() {
  const [page, setPage] = useState('register');
  const { token, logout, username } = useAuth();

  useEffect(() => {
    if (token && (page === 'register' || page === 'login')) {
      setPage('home');
    }
  }, [token, page]);

  return (
    <div className="App">
      <h1>Face Detection Auth System</h1>
      <div style={{ marginBottom: 20 }}>
        {!token && <>
          <button onClick={() => setPage('register')}>Register</button>
          <button onClick={() => setPage('login')}>Login</button>
        </>}
        {token && <>
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('about')}>About</button>
          <button onClick={logout}>Logout</button>
        </>}
      </div>
      {!token && page === 'register' && <Register onSuccess={() => setPage('login')} />}
      {!token && page === 'login' && <Login onSuccess={() => setPage('home')} />}
      {token && page === 'home' && <Home />}
      {token && page === 'about' && <About />}
      {token && <div style={{ marginTop: 16, color: '#555' }}>Logged in as <b>{username}</b></div>}
    </div>
  );
}

export default function AppWithProvider() {
  return <AuthProvider><App /></AuthProvider>;
}
