import { useState } from "react"
import './FormHandle.css';

const FormHandle = () => {
    const [name, setName] = useState('');

    const HandleSubmit =(e) =>{
        e.preventDefault();
        console.log('Form Submitted', name);   
        setName('')
    } 
  return (
    <div>
        <h1>Form Handle </h1>
        

        <form onSubmit={(e)=>{
            HandleSubmit(e)
        }} >
            <input 
            onChange={(e)=>{
                setName(e.target.value)
                
            }} 
            type="text"
             name="" id=""  
             placeholder="enter name"
             value={name}/>
            <button>Submit</button>
        </form>
    </div>
  )
}

export default FormHandle