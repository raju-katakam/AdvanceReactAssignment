import React from 'react'
import { useAuth } from './AuthContext';

function Home2() {
   const { user } = useAuth();

  return (
    <div className="p-10 text-center">
      {user ? (
        <h2 className="text-2xl font-bold text-green-600">
          Welcome, {user.name}!
        </h2>
      ) : (
        <h2 className="text-2xl font-bold text-red-600">
          Please Login
        </h2>
      )}
    </div>
  );
}
export default Home2
