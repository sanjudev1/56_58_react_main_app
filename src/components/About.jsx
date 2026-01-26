import { useContext } from "react"
import ControlledCom from "./controlledComponent"
import CustomCarousel from "./CustomCarosel"
import CustomNavbar from "./CustomNavbar"
import { Counter } from "./blinkitusers"



function About(){
  
   return(
    <>
    <CustomNavbar/>
    <CustomCarousel/>
    
    <Counter/>

    </>
   ) 
}
export default About