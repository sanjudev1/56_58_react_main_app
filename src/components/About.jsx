import ControlledCom from "./controlledComponent"
import CustomCarousel from "./CustomCarosel"
import CustomNavbar from "./CustomNavbar"


function About(){
   return(
    <>
    <CustomNavbar/>
    <CustomCarousel/>
    <ControlledCom/>
    <h1>this is about page</h1>
    </>
   ) 
}
export default About