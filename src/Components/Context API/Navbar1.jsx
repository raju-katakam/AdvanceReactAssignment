import React from 'react'
import { useAuth } from './AuthContext';

function Navbar1() {
 const { user, login, logout } = useAuth();

  return (
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">Auth App</h1>

      {user ? (
        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      ) : (
        <button
          onClick={login}
          className="bg-green-500 px-4 py-2 rounded"
        >
          Login
        </button>
      )}
    </div>
  );
}

export default Navbar1;
