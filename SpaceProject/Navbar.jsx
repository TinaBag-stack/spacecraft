
import Logo from "./Logo"
import Menubar from "./Menubar"
import Navlist from "./Nalist"
import "./Navbar.css"
const Navbar=()=>{
	
	return(
		<div className="navbar">
			<Logo/>
			<Navlist/>
			<Menubar/>
		</div>

	)
}
export default Navbar