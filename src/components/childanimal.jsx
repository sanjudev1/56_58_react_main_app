import React, { useMemo } from "react"
import SubChildAnimal from "./subchildanimal"


function ChildAnimal(prop){
    console.log("Child animal",prop.sum)
    const total=useMemo(()=>{
       return [1,2,3,4].reduce((a,b)=>{
        console.log("calculating...")
        return a+b})
    },[])
    return(<>
    <h1>{total}</h1>
    <SubChildAnimal/>
    </>)
}

export default React.memo(ChildAnimal)