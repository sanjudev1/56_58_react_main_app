import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { CustomSpinner } from "./Customspinner"
import useFetch from "../customhooks/usefetch"
import { useSelector } from "react-redux"


function Recipe(){
      const count = useSelector((state) => state)
      console.log(count)
    let {id}=useParams()
  const {data:recipe}= useFetch(`https://dummyjson.com/recipes/${id}`)
    return(<>
    <h1>recipe{id}</h1>

    {recipe?<img src={recipe.image} style={{width:"300px"}}/>:<CustomSpinner/>}
    </>)
}
export default Recipe