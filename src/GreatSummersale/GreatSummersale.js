import { useNavigate } from "react-router-dom";
import './GreatSummersale.css'


const GreatSummersale=()=>{
    const navigate = useNavigate();
    
    const Store=()=>{
      navigate("/Storebutton")
    }
  const Mobile = () => {
    navigate("/Mobilebutton");
  };
  const Furniture=()=>{
    navigate("/Furniturebutton")
  }
  const Image=()=>{
    navigate("/Images")
  }
    return(
<>
        <div className='offer'>
            
            <img src="https://m.media-amazon.com/images/I/21Yn7so-8AL.jpg" alt="offer"/>
           <img src="https://m.media-amazon.com/images/I/312ec-uW3qL.jpg"alt="offer"/>
            <img src="https://m.media-amazon.com/images/I/51jQLLrGbTL.png"alt="offer"/>
            <img src="https://m.media-amazon.com/images/I/41kBgLKlLrL.png"alt="offer"/>
           <img src="https://m.media-amazon.com/images/I/310xH4l+zBL.jpg"alt="offer"/>
            
        </div>
        <div className='Top-deal'>
        <button className='buttons'>Top deal with Exchange</button>
        <button className='buttons' onClick={Store}>Store</button>
        <button className='buttons' onClick={Mobile}>Mobiles</button>
        <button className='buttons'>Electronics</button>
        <button className='buttons' onClick={Furniture}>Furniture</button>
    
     
        </div>
        <div className='mobiles'>
            <img src="https://img.freepik.com/free-photo/still-life-tech-device_23-2150722663.jpg?ga=GA1.1.1526611135.1743771564&semt=ais_hybrid&w=740"  onClick={Image}alt="mobile"/>
            <img src="https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437075.jpg?ga=GA1.1.1526611135.1743771564&semt=ais_hybrid&w=740" alt="mobile"/>
            <img src="https://img.freepik.com/premium-photo/mobile-smartphone-cellphone-green-mint-color-front-back-view-white-isolate-mock-up-empty-blank-techn_178037-2116.jpg?ga=GA1.1.1526611135.1743771564&semt=ais_hybrid&w=740" alt="mobile"/>
            <img src="https://img.freepik.com/premium-vector/realistic-blue-smartphone-front-back-sides-mobile-phone-blank-screen-white-screen_251763-92.jpg?ga=GA1.1.1526611135.1743771564&semt=ais_hybrid&w=740" alt="mobile"/>
            <img src="https://img.freepik.com/free-vector/realistic-style-new-smartphone-model_23-2148380821.jpg?ga=GA1.1.1526611135.1743771564&semt=ais_hybrid&w=740" alt="mobile"/>
        
        </div>
    
        
</>
      
        
    )
}
export default GreatSummersale;