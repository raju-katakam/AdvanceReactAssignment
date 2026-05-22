import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../../redux/userSlice";

function UserAddForm({ editUser, setEditUser }) {
  const dispatch = useDispatch();

  const [name, setName] = useState(editUser ? editUser.name : "");
  const [email, setEmail] = useState(editUser ? editUser.email : "");

    // Show previous values on edit
  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    if (editUser) {
      dispatch(
        updateUser({
          id: editUser.id,
          name,
          email,
        })
      );

      setEditUser(null);
    } else {
      dispatch(
        addUser({
          id: Date.now(),
          name,
          email,
        })
      );
    }

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserAddForm;