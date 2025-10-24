import Listiterator from "./Listiterator"

const Navlist=()=>{
	const list=["FALCON9","FALCONHEAVY","DRAGON","STARSHIP","HUMANSPACEFLIGHT","RIDESHARE","STARSHIELD","STARLINK"]

	return(
		<div className="navlist">
			<Listiterator data={list}/>
		</div>
	)
}
export default Navlist