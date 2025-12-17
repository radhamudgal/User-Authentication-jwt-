import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './signup.css';

const SignIn = () => {
  const navigate = useNavigate()

    // State variables for form inputs

{/*const [username, setUsername] = useState('');
console.log('username',username);*/}

    const [email, setEmail] = useState('');
    console.log('email',email);

    const [password, setPassword] = useState('');
    console.log('password',password);

    //function to signup user

    const signInUser=async(e)=>{
        e.preventDefault();

        try {
        const response=await axios.post("http://localhost:5000/api/auth/login", 
            // req.body
        {email,password},
        {withCredentials:true}
        );

        if(response.data){
          navigate("/")
        }
        console.log(response.data);
        }catch(err){
            console.log("Error while signing in!",err);
        }
    }
  return (
    <div>
      <h1>SignIn Page</h1>

      {/* Registration Form */}

      <form onSubmit={signInUser} className='signup_form'>
      {/* <input type="text" placeholder='Username' onChange={(e)=> setUsername(e.target.value)} />*/}
       <input type="email" placeholder='Email' onChange={(e)=> setEmail(e.target.value)}/>
       <input type="password" placeholder='Password' onChange={(e)=> setPassword(e.target.value)}/> 
       <button type='submit'>SignIn</button>
      </form>
    </div>
  )
}

export default SignIn

