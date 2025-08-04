import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [name,setName] = useState("Rudar");
  const [age,setAge] = useState(18);
  const [gender,setGender] = useState("Male");

  const handleSubmit = async()=>{
    const result = await axios.post("http://localhost:3000/post",{name:name,age:age,gender});
    console.log(result.data);
  }

  return (
      <div>
        <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} />
        <input type="numpad" value={age} onChange={(e)=>{setAge(e.target.value)}} />
        <input type="text" value={gender} onChange={(e)=>{setGender(e.target.value)}} />
        <button onClick={handleSubmit}>Click here</button>
      </div>
  )
}

export default App
