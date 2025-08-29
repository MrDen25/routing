
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      setUsers(data)
    })
  }, [])




  return (
    <div className="users">
      <h1>Users</h1>
      {users.map(u =>
        <li key={u.id}>
          <Link to={`/users/${u.id}`}>{u.name}</Link>
        </li>
      )}




    </div>
  );
}
