import React,{useState} from 'react';
import './SignComponent.css'
const SignComponent=()=>{
    const [data,setData]=useState({
        username:'',
        Email:'',
        password:'',
        confirmpassword:'',
    })
const {username,Email,password,confirmpassword}=data;
    const ChangeHandler=e=>{
        setData({...data,[e.target.name]:[e.target.value]})
        setData(e.target.value)
    }
    const SubmitHandler=e=>{
        e.preventDefault();
        console.log(data);
    }

   
 
    return(
        <form onSubmit={SubmitHandler}>
            <input type="text"  name="username" value={username} onChange={ChangeHandler}placeholder='username' className='input'/><br></br>
            <input type="text"  name="Email" value={Email} onChange={ChangeHandler}placeholder='Email' className='input'/><br></br>
            <input type="password" name="password" value={password} onChange={ChangeHandler} placeholder='password'className='input'/><br></br>
            <input type="password"  name=" confirm password" value={confirmpassword} onChange={ChangeHandler}placeholder=' confirm password'className='input'/><br></br>
            <button>log in</button>
         

            
        </form>
    )
}
export default SignComponent;