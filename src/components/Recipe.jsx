import { useEffect, useState } from "react"
import { useParams } from "react-router"


function Recipe(){
    const [recipe,setrecipe]=useState("")
   let {id}=useParams()

   useEffect(()=>{
    fetch(`https://dummyjson.com/recipes/${id}`)
.then(res => res.json())
.then((response)=>{
    setrecipe(response)
});
   },[])
   
    return(<>
    <h1>recipe{id}</h1>
    {recipe&&<img src={recipe.image} style={{width:"300px"}}/>}
    </>)
}
export default Recipe