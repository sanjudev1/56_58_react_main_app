import { useEffect, useState } from "react"
import { Link } from "react-router";



function FetchProducts(){
  const [recipes,setrecipes]=useState("") // state ni create cheyali
  //<--------------------------> 
  useEffect(()=>{
    //copy the dummyjson code
    fetch('https://dummyjson.com/recipes')
    .then(res => res.json())
    .then((jsonresponse)=>{
      setrecipes(jsonresponse.recipes) // response ni state ki update cheystunna
    });
    //
   },[])
  // <------------------------>
  return(<>
    {recipes.length>0 && recipes.map(item=><Link to={`/recipe/${item.id}`}><img src={item.image} style={{width:"250px"}}/></Link>)}
  </>)
}
export default FetchProducts