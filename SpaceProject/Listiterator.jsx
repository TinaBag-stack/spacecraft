const Listiterator=(props)=>{
	console.log(props.data)
	return(
		<>
		{
			props.data.map((ele,index)=>{
				return(<li key={index}>{ele}</li>)
			})
		}
		</>
	)
}
export default Listiterator