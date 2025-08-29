import { useState } from "react";
import { useEffect } from "react";
import {Link, useParams } from "react-router-dom";


export default function User() {
  const { id } = useParams()
  const[user,setUser] = useState([])


  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      const user = data.find(u => u.id === Number(id))
      setUser(user)
    })

  },[id])




  return (
    <div className="user-page">
      <Link to='/users'>Back</Link>
      <h1>User</h1>

      <p>{user.name }</p>
      <p>{user.age}</p>
      <p>{user.email }</p>

  </div>
  );



}
