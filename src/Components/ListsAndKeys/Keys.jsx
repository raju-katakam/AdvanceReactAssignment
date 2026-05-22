import React from 'react'

function Keys() {

  const users = [
    { id: 1, name: "Raju" },
    { id: 2, name: "Amit" },
    { id: 3, name: "Priya" },
    { id: 4, name: "Neha" }
  ];
  return (
    <div>
    <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Keys
