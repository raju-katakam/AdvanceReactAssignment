import React from 'react'

function UserCard(props) {
  return (
    <div
       style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        width: "250px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        margin: "20px auto",
      }}
    >
      <h2>{props.name}</h2>
      <p>
        <strong>Age:</strong> {props.age}
      </p>
      <p>
        <strong>Location:</strong> {props.location}
      </p>
    </div>
  )
}

export default UserCard
