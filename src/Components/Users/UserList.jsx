import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../../redux/userSlice";

function UserList({ setEditUser }) {
  const users = useSelector((state) => state.users.users);

  const dispatch = useDispatch();

  return (
    <div>
      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No Users Found</p>
      ) : (
        users.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <button onClick={() => setEditUser(user)}>
              Edit
            </button>

            <button
              onClick={() => dispatch(deleteUser(user.id))}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default UserList;