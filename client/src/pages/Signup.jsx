import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './signup.css'

const Signup = () => {

     //navigate 
    const navigate=useNavigate();

    // State variables for form inputs

    const [username, setUsername] = useState('');
    console.log('username',username);

    const [email, setEmail] = useState('');
    console.log('email',email);

    const [password, setPassword] = useState('');
    console.log('password',password);

    //function to signup user

    const signupUser=async(e)=>{
        e.preventDefault();

        try {
        const response=await axios.post("http://localhost:5000/api/auth/register", 
            // req.body
        {username,email,password}
        );

        // on successful signup navigate to signin page

        navigate("/signin");
        if(response.data){
        console.log(response.data);
        }

        console.log(response.data);
        }catch(err){
            console.log("Error while registering the user",err);
        }
    };
  return (
    <div>
      <h1>Signup Page</h1>

      {/* Registration Form */}

      <form onSubmit={signupUser} className='signup_form'>
        <input type="text" placeholder='Username' onChange={(e)=> setUsername(e.target.value)} />
        <input type="email" placeholder='Email' onChange={(e)=> setEmail(e.target.value)}/>
        <input type="password" placeholder='Password' onChange={(e)=> setPassword(e.target.value)}/> 
        <button type='submit'>Signup</button>
      </form>
    </div>
  )
}

export default Signup