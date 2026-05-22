import React, { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import db from "../../../firebase/db";
import { NavLink } from "react-router";



const EmployeeList = () => {

  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    desg: "",
    email: "",
    exp: "",
    eimage: "",
  });

  // Fetch Employees

  const fetchEmployees = async () => {

    const querySnapshot = await getDocs(collection(db, "employees"));

    const empData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setEmployees(empData);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete Employee

  const handleDelete = async (id) => {

    await deleteDoc(doc(db, "employees", id));

    alert("Employee Deleted");

    fetchEmployees();
  };

  // Edit Employee

  const handleEdit = (emp) => {

    setEditId(emp.id);

    setEditData(emp);
  };

  // Update Employee

  const handleUpdate = async () => {

    const employeeRef = doc(db, "employees", editId);

    await updateDoc(employeeRef, editData);

    alert("Employee Updated");

    setEditId(null);

    fetchEmployees();
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold text-center mb-10">
        Employee List
      </h1>
        <div className='flex justify-content-end'>
            <NavLink className={'px-3 py-2 bg-blue-400 text-white rounded ml-auto'} to={'/Employees/create'}>Create New</NavLink >
        </div>
      <div className="grid md:grid-cols-3 gap-6">

        {employees.map((emp) => (

          <div
            key={emp.id}
            className="bg-white shadow-xl rounded-xl p-5"
          >

            <img
              src={emp.eimage}
              alt=""
              className="w-24 h-24 rounded-full mx-auto object-cover"
            />

            {
              editId === emp.id ? (
                <div className="space-y-2 mt-4">

                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        name: e.target.value,
                      })
                    }
                    className="w-full border p-2 rounded"
                  />

                  <input
                    type="text"
                    value={editData.desg}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        desg: e.target.value,
                      })
                    }
                    className="w-full border p-2 rounded"
                  />

                  <button
                    onClick={handleUpdate}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Save
                  </button>

                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-center mt-3">
                    {emp.name}
                  </h2>

                  <p className="text-center">
                    {emp.desg}
                  </p>

                  <p className="text-center">
                    {emp.email}
                  </p>

                  <p className="text-center">
                    {emp.exp} Years
                  </p>

                  <div className="flex justify-center gap-4 mt-4">

                    <button
                      onClick={() => handleEdit(emp)}
                      className="bg-yellow-500 text-white px-4 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="bg-red-600 text-white px-4 py-1 rounded"
                    >
                      Delete
                    </button>

                  </div>
                </>
              )
            }

          </div>
        ))}

      </div>
    </div>
  );
};

export default EmployeeList;