import Listiterator from "./Listiterator"

const Footer=()=>{
	const list=["SpaceX © 2025","PRIVACY POLICY", "SUPPLIERS"]
	return(
		<footer>
			<ul>
				<Listiterator data={list}/>
			</ul>
		</footer>
			
		
	)
}
export default Footer