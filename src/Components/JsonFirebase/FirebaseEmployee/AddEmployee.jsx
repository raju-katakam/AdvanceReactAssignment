import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";

import { useNavigate } from "react-router-dom";
import db from "../../../firebase/db";

const AddEmployee = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    desg: "",
    email: "",
    exp: "",
    eimage: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.name ||
      !formData.desg ||
      !formData.email ||
      !formData.exp
    ) {
      alert("Please fill all fields");
      return;
    }

    await addDoc(collection(db, "employees"), formData);

    alert("Employee Added Successfully");

    navigate("/employees");

    setFormData({
      name: "",
      desg: "",
      email: "",
      exp: "",
      eimage: "",
    });
  };

  return (
    <div className="flex justify-center mt-10">

      <form className="bg-white p-8 shadow-xl rounded-xl w-[500px] space-y-4">

        <h2 className="text-2xl font-bold text-center">
          Add Employee
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="desg"
          placeholder="Designation"
          value={formData.desg}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          name="exp"
          placeholder="Experience"
          value={formData.exp}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="eimage"
          placeholder="Image URL"
          value={formData.eimage}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Add Employee
        </button>

      </form>
    </div>
  );
};

export default AddEmployee;
