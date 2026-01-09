import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const [email,Setemail] = useState('')
    const [pass,Setpass] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async(e)=>{
      e.preventDefault()

     const data =  await fetch('http://localhost:5000/api/user/Login',
        {
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({email,pass})
        }
      )

      const data2 = await data.json()

      alert(data2.message);
     if(data2.suceess){
      navigate('/dashboard')
     }
      
    }

  return (
    <div> 
      <form onSubmit={handleSubmit} action="" className='flex flex-col justify-center items-center my-20 gap-10'>
        <h1 className='text-center font-bold'>LOGIN</h1>
        <input type="text" placeholder='Enter a email' onChange={(e)=>Setemail(e.target.value)} value={email} className='border border-black rounded' />
        <input type="text" placeholder='Enter password' onChange={(e)=>Setpass(e.target.value)} value={pass} className='border border-black rounded'/>

        <button type='submit' className='bg-blue-600 h-8 w-12 rounded text-white font-semibold'>LOGIN</button>
      </form>
    </div>
  )
}

export default Login
