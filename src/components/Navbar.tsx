import logo from "../logo.svg"
import Navcomp from "../components/Navcomp"
import ProfileCard from "./Profilecard";
export function Navbar(){
    return (
    <div style={{display : "flex", justifyContent :"space-between"}}>
        <div style={{backgroundColor: "red" , height: "100px", width: "100px"}}>
           <img src={logo} alt ="logo"/>
        </div>
        <Navcomp/>
        <Navcomp/>
        <Navcomp/>
        <Navcomp/>
        <ProfileCard/>
    </div>
    )
}
export default Navbar;
//each file exporst only a single component
