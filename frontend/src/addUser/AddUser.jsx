import React from 'react'
import "./addUser.css";
const addUser = () => {
  return (
    <div className='addUser'>
        <h3>Add New User</h3>
        <form className='addUserForm'>
            <div  className='inputGroup'>
                <label htmlFor="name">Name:</label>
                <input type="text"
                 id="name"
                 autoComplete='off'
                 placeholder='Enter your Name'
                 />
            </div>
            <div  className='inputGroup'>
                <label htmlFor="Email">Email:</label>
                <input type="string"
                 id="Email"
                 autoComplete='off'
                 placeholder='Enter your Email'
                 />
            </div>
            <div  className='inputGroup'>
                <label htmlFor="Address">Address:</label>
                <input type="string"
                 id="Address"
                 autoComplete='off'
                 placeholder='Enter your Address'
                 />
            </div>
            <div  className='inputGroup'>
             <button type="button" class="btn btn-success">Submit</button>
            </div>


        </form>

    </div>
  )
}

export default addUser;
