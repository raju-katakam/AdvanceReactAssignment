import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Jsxexample from './Components/Jsxexample'
import Greeting from './Components/Greeting'
import WelcomeMessage from './Components/WelcomeMessage'
import UserCard from './Components/PropsStates/UserCard'
import Counter from './Components/PropsStates/Counter'
import Buttonclick from './Components/ReactEvents/Buttonclick'
import FormEvent from './Components/ReactEvents/FormEvent'
import LoginLogout from './Components/Conditional Rendering/LoginLogout'
import VotingEligibility from './Components/Conditional Rendering/VotingEligibility'
import List from './Components/ListsAndKeys/List'
import Keys from './Components/ListsAndKeys/Keys'
import UserForm from './Components/Forms in React/UserForm'
import UsersList from './Components/class comp(Didmount,update,unmount)/UsersList'
import UpdateAndUnmount from './Components/class comp(Didmount,update,unmount)/UpdateAndUnmount'
import UseState from './Components/Hooks/UseState'
import UseEffect from './Components/Hooks/UseEffect'
import Counter1 from './Components/Counter1'
import { Route, Routes } from 'react-router-dom'
import { NavLink } from "react-router-dom"
import Home from './Components/Route in React/Home'
import About from './Components/Route in React/About'
import Navbar from './Components/Route in React/Navbar'
import Contact from './Components/Route in React/Contact'
import UserTable from './Components/JsonFirebase/UserTable'
import Create from './Components/JsonFirebase/Employee/Create'
import View from './Components/JsonFirebase/Employee/View'
import Edit from './Components/JsonFirebase/Employee/Edit'
import CreateUser from './Components/JsonFirebase/Users/CreateUser'
import Login from './Components/JsonFirebase/Users/Login'
import Profile from './Components/JsonFirebase/Users/Profile'
import EmployeeList from './Components/JsonFirebase/FirebaseEmployee/EmployeeList'
import AddEmployee from './Components/JsonFirebase/FirebaseEmployee/AddEmployee'
import ThemeProvider from './Components/Context API/ThemeContext'
import Home1 from './Components/Context API/Home1'
import { AuthProvider } from './Components/Context API/AuthContext'
import Home2 from './Components/Context API/Home2'
import Navbar1 from './Components/Context API/Navbar1'
import Counter2 from './Components/Redux/Counter2'
import TodoInput from './Components/Redux/Task/TodoInput'
import TodoList from './Components/Redux/Task/TodoList'
import UserAddForm from './Components/Users/UserAddForm'
import UserList from './Components/Users/UserList'

function App() {
  const [count, setCount] = useState(0)

  const inputRef = useRef();
   const showValue = () => {
    alert(inputRef.current.value);
  };

  const [user, setUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  return (
    <>
    
      <div>
        {/* <nav>
          <NavLink to="/">Home</NavLink> |{" "}
          <NavLink to="/about">About</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes> */}
        <ThemeProvider>
          <Navbar />
          <Home1 />
        </ThemeProvider>

      <div style={{ padding: "20px" }}>
        <h1>Redux Toolkit CRUD App</h1>

        <UserAddForm
          editUser={editUser}
          setEditUser={setEditUser}
        />

        <UserList setEditUser={setEditUser} />
      </div>
        <AuthProvider>
          <Navbar1 />
          <Home2 />
        </AuthProvider>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path='/Employee/create' element={<Create />}></Route>
        <Route path='/Employee' element={<View />}></Route>
        <Route path='/Employee/edit/:id' element={<Edit />}></Route>

        <Route path='/Employees/create' element={<AddEmployee />}></Route>
        <Route path='/Employees' element={<EmployeeList />}></Route>

        <Route path='/User/create' element={<CreateUser />}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/profile' element={<Profile />}></Route>
      </Routes>
         
          {
            user ? (
              <EmployeeList />
            ) : (
              <Login setUser={setUser} />
            )
          }
          <Jsxexample />
          <Greeting name="Raju" />
          <WelcomeMessage />
          <UserCard 
            name="Raju"
            age={22}
            location="Surat"
          />
          <Counter />
          <Buttonclick />
          <FormEvent />
          <LoginLogout />

          <VotingEligibility />
          <List />
          <Keys />
          <UserForm />
          <UsersList  />
          <UpdateAndUnmount />
          <UseState />
          <UseEffect />
          <Counter1 />
          <UserTable />
          {/* <Counter2 /> */}
          <h1>Hello, React!</h1>
      </div>
    {/* <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-6">Recoil Todo App</h1>
      <div className="w-full max-w-md bg-white p-4 rounded-xl shadow">
        <TodoInput />
        <TodoList />
      </div>
    </div> */}
      <div style={{ padding: "20px" }}>
        <input type="text" ref={inputRef} />

        <button onClick={showValue}>
          Show Value
        </button>
      </div>
    </>
  )
}

export default App
