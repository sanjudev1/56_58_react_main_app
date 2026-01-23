import CustomCarousel from "./components/CustomCarosel"
import CustomNavbar from "./components/CustomNavbar"
import FetchProducts from "./components/fetchproducts"
import ParentAnimal from "./components/parentanimal"


function App(){
  return(
    <>
    <CustomNavbar/>
    <CustomCarousel/>
    <ParentAnimal/>
   <FetchProducts/>
    </>
  )
}
export default App