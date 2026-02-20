import React from 'react'
import { useState } from 'react'

import "./Login.css"
import logo from '../../assets/logo.png'
import { login,signup } from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {
  const [singState, setSingState] = useState('Sing In')
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)

  const user_auth=async(e)=>{
  console.log(name,email,password)
  e.preventDefault()
  setLoading(true)
  if(singState=='Sing In'){
      await login(email,password)
    }else{
    await signup(name,email,password)

  }
  setLoading(false)

}
  return (
    loading?<div className="login-spinner">
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} className='login-log' alt="" />
      <div className="login-form">
        <h1>{singState}</h1>
        <form action="">
          {singState === 'Sing Up' ? <input onChange={(e)=>(setName(e.target.value))} type="text" placeholder='Your name' /> : <></>}

          <input onChange={(e)=>(setEmail(e.target.value))} type="emial" placeholder='Email' />
          <input onChange={(e)=>(setPassword(e.target.value))} type="password" placeholder='Password' />
          <button onClick={user_auth} type='submit'>Sing In</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="checkbox"> Remember Me</label>
            </div>
            <p >Need Help?</p>
          </div>

        </form>
        <div className="form-swith">
          {singState === 'Sing In' ?
           <p>New to Netflix?<span onClick={()=>setSingState('Sing Up')}>Sing Up Now</span></p> :
            <p>Already have account?<span onClick={()=>setSingState('Sing In')} >Sing in Now</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login
