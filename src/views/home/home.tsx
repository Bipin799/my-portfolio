import React from 'react';

// projects-imports
import { useAuth } from '../../hooks/use-auth';

//----------------------------------------------- Home -----------------------------------------------

export function Home() {
  const { isAuthenticated, performLogout } = useAuth();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Welcome to the Portfolio App</h1>
      <p>This is a fully scaffolded application with Redux, Axios, and Vite.</p>
      {isAuthenticated ? (
        <button onClick={performLogout}>Logout</button>
      ) : (
        <p>Please navigate to the login page to sign in.</p>
      )}
    </div>
  );
}

export default Home;
