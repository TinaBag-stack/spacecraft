import Navbar from "./Navbar"
import "./SpaceChild.css";

const SpaceChild=({item})=>{  //! iteam is use to call prop
  return(
    <section className="image-section">
        <img src={item.imgSrc} alt={item.mainHeading} />
        <div className="overlay"></div>  //!semi-transparent for text

        <div className="text-content">
            <h3>{item.subHeading}</h3>
            <h1>{item.mainHeading}</h1>
            <button>{item.btnText}</button>
        </div>
    </section>
  )  
}

export default SpaceChild