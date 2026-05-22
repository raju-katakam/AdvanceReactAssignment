import React, { useState } from 'react'

function LoginLogout() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

  return (
    <div>
      <h2>
        {isLoggedIn ? "Welcome User!" : "Please Login"}
      </h2>

      {isLoggedIn ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  )
}

export default LoginLogout
