import { useContext } from "react"
import ControlledCom from "./controlledComponent"
import CustomCarousel from "./CustomCarosel"
import CustomNavbar from "./CustomNavbar"
import { Waiter_1 } from "../main"


function About(){
   const data=useContext(Waiter_1)
   return(
    <>
    <CustomNavbar/>
    <CustomCarousel/>
    <ControlledCom/>
    <h1>this is about page {data}</h1>

    </>
   ) 
}
export default About