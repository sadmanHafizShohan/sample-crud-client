import React, { use, useState } from "react";
import { Link } from "react-router";

const Users = ({ usersPromise }) => {
  const initialUsers = use(usersPromise);
  console.log(initialUsers);
  const [users, setUsers] = useState(initialUsers);
  const handleSubmitUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };
    console.log(newUser);

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("data from database", data);
        if (data.insertedId) {
            newUser._id = data.insertedId
            const newUsers = [...users, newUser]
            setUsers(newUsers)
          alert("User added successfully");
          e.target.reset();
        }
      });
  };
  const handleDeleteButton = (id)=> {
    console.log('delete this user', id)
    fetch(`http://localhost:3000/users/${id}`,{method:'DELETE'})
    .then(res => res.json())
    .then(data =>{
        if(data.deletedCount)
        {
            const remainingUsers = users.filter(user => user._id !== id)
            setUsers(remainingUsers)
            alert('user deleted successfully')
            console.log('delete after', data)
        }
        
    })
  }
  return (
    <>
      <div>
        <h4>Number of users: {users.length}</h4>
        <form onSubmit={handleSubmitUser}>
          <input type="text" name="name" id="" /> <br />
          <input type="text" name="email" id="" /> <br />
          <input type="submit" value="Add User" />
        </form>
      </div>
      <div>
        {
            users.map(user => <p 
                key={user._id}>
                    {user.name}:{user.email}
                    <Link to={`/update/${user._id}`}>Edit</Link>
                    <Link to={`/users/${user._id}`}>Details</Link>
                    <button onClick={()=>handleDeleteButton(user._id)}>X</button>
                    </p>)
        }
      </div>
    </>
  );
};

export default Users;
