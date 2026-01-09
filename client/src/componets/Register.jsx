import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  const [pass,Setpass] = useState('')
  const [email,Setemail] = useState('')
  const [name,setname] = useState('')

  const navigate = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault()

    const data = await fetch('http://localhost:5000/api/user/register',
      {
        method:"POST",
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name,email,pass})
      }
    )

    const data2 = await data.json();

    alert(data2.message)
    navigate('/');

  }

  return (
    <div>
      <form onSubmit={handleSubmit} action="" className='flex flex-col justify-center items-center my-20 gap-10'>
        <h1 className='text-center font-bold'>REGISTER</h1>
        <input type="text" placeholder='Enter name' onChange={(e)=>setname(e.target.value)} value={name} className='border border-black rounded' />
        <input type="text" placeholder='Enter a email' onChange={(e) => Setemail(e.target.value)} value={email} className='border border-black rounded' />
        <input type="text" placeholder='Enter password' onChange={(e) => Setpass(e.target.value)} value={pass} className='border border-black rounded' />

        <button type='submit' className='bg-blue-600 h-8 w-12 rounded text-white font-semibold'>submit</button>
      </form>
    </div>
  )
}

export default Register
