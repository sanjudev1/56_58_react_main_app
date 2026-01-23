import { useCallback, useState } from "react"
import ChildAnimal from "./childanimal"
import { set } from "react-hook-form"


function ParentAnimal(){
    const [count,setcount]=useState(0)
    console.log("parent animal")
    const handleclick=()=>{
        setcount(count+1)
    }
    const sample=useCallback(()=>{
        return ()=>{}
    },[]) // new memory address
    return(<>
    <button onClick={handleclick}>parent ni shake cheydam</button>
    <ChildAnimal sum={sample}/>
    </>)
}

export default ParentAnimal