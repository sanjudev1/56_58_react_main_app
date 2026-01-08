import { useRef, useState } from "react"


function ControlledCom(){
    const name=useRef("")
    const password=useRef("")
    
   
    const handleSubmit=(e)=>{
        // form refresh 
        e.preventDefault()
        console.log("form is submitted",name.current.value,password.current.value)
    }
    console.log("render..")
  return(<>
  <form onSubmit={handleSubmit}>
    <input type="text" placeholder="Enter your name" ref={name} />
    <input type="password" placeholder="Enter your password" ref={password} />
    <button type="submit">save</button>
  </form>
  </>)
}
export default ControlledCom