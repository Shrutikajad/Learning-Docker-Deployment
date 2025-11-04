import React from 'react'
import './App.css'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {

  const[message,setMessage]=useState("")

  useEffect(()=>{
    fetch("http://localhost:3000/api/message")
    .then((res)=>res.json())
    .then((data)=>setMessage(data.message))
    .catch((err)=>{console.error("error fetching msg",err);
    })
  },[])

  return (
  <>
  
    <div className=''>Welcome to chaicode frontend</div>
    <h3>{message}</h3>
    </>
  )
}

export default App