import axios from "axios";
import { useEffect, useState } from "react";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/users`)
      .then((res) => {
        console.log("API response:", res.data);
        setUsers(res.data);
      })
      .catch((err) => console.error(err));
  }, []);


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">MERN Boilerplate 🚀</h1>
      <UserList users={users} />
    </div>
  );
}

export default App;
