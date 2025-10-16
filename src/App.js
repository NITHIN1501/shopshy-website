import{BrowserRouter,Routes,Route} from'react-router-dom';
import MenswearComponent from './MenswearComponent/MenswearComponent';
import WomenswearComponent from './WomenswearComponent/womenswearComponent';
import KidswearComponent from './KidswearComponent/KidswearComponent';
import HeaderComponent from './HeaderComponent/HeaderComponent';
import GreatSummersale from './GreatSummersale/GreatSummersale';
import ImageComponent from './ImageComponent/ImageComponent';
import SignComponent from './SignComponent/SignComponent';
import MobileComponent from './MobileComponent/MobileComponent';
import FurnitureComponent from './FurnitureComponent/FurnitureComponent';
import StoreComponent from './StoreComponent/StoreComponent';
import CartComponent from './CartComponent/CartComponent';
import Slideshow from './Slideshow/Slideshow';


import './App.css';

function App() {
  return (
    <>
    <BrowserRouter>
    
    <HeaderComponent/>
  
    
    <Routes>
      <Route path="/" element={<MenswearComponent/>}/>
      <Route path="/Womenswear" element={<WomenswearComponent/>}/>
      <Route path="/Kidswear" element={<KidswearComponent/>}/>
      <Route path="/summersalebutton" element={<GreatSummersale/>}/>
      <Route path="/Images" element={<ImageComponent/>}/>
      <Route path="/Sign" element={<SignComponent/>}/>
      <Route path="/Mobilebutton" element={<MobileComponent/>}/>
      <Route path="/Furniturebutton" element={<FurnitureComponent/>}/>
      <Route path="/Storebutton" element={<StoreComponent/>}/>
      <Route path="/cart" element={<CartComponent/>}/>
      <Route path="/SLideshow" element={<Slideshow/>}/>
    </Routes>
    </BrowserRouter>
 
  

</>
  )
}

export default App;
