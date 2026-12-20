import { useEffect, useState } from 'react'
import UsersTable from './components/UsersTable';
import AddUser from './components/AddUser';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    let result = await fetch('http://localhost:5000/api/users/');
    let allusers = await result.json();
    console.log(allusers);

    setUsers(allusers);
  }

  const addUser = async (newUser) => {
    // send req to api ()
    // await fetch("http://localhost:5000/api/users/", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(newUser),
    // });

    await axios.post("http://localhost:5000/api/users/", { newUser });
    fetchUsers();

  }

  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/api/users/${id}`, {
      method: "DELETE",
    });
    // await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  }

  useEffect(() => {
    fetchUsers();
  }, [])

  return (
    <>
      <AddUser onAdd={addUser} />
      <UsersTable users={users} onDelete={deleteUser} />
    </>
  )
}

export default App
