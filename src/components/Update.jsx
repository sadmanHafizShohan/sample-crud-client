import React, { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const Update = () => {
    const user = useLoaderData();
    console.log(user)
    const handleSubmitUpdate = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const updateUser = {name, email}
        console.log(updateUser);
        fetch(`http://localhost:3000/users/${user._id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify(updateUser)
        })
        .then(res => res.json())
        .then(data =>{
            if(data.modifiedCount){
                console.log('data after update', data)
                alert('User update successfully')
                window.location.reload();
            }
        })
    }
    return (
        <div>
            <form onSubmit={handleSubmitUpdate}>
                <input type="text" name="name" defaultValue={user.name} /> <br />
                <input type="text" name="email" defaultValue={user.email} /> <br />
                <input type="submit" value="Update" />
            </form>
        </div>
    );
};

export default Update;