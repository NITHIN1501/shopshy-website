
import React,{useState,useEffect} from 'react';
import './StoreComponent.css';
const StoreComponent = () => { 
    
    const[products,setProducts]=useState([]);
    const[searchTerm, setSearchTerm]=useState("");
   
 
    const changeHandler=e=>{
    setSearchTerm(e.target.value)
    }
    const submitHandler=e=>{
    e.preventDefault();
    }

 useEffect(() => {
    fetch('https://dummyjson.com/carts')
      .then((res) => res.json())
      .then((json) => {
        const allProducts = json.carts.flatMap(cart => cart.products);
        setProducts(allProducts);
      });
  }, []); 
 const filteredData = products.filter(item =>
    item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.price.toString().includes(searchTerm) ||
    item.quantity.toString().includes(searchTerm) ||
    item.total.toString().includes(searchTerm)
  );
  

return(
<div className='main'>
    <h1>Store</h1>
    <form onSubmit={submitHandler}>
    <input type='text' className='text' name="searchTerm" value={searchTerm} onChange={changeHandler} placeholder='search'/><br></br>
 
    </form>
    <div className='data'>
    {filteredData.map((item)=>(
            <div className="images" key={item.id}>
            <img src={item.thumbnail} alt="img" width="300" /> 
           
            <h2>{item.title}</h2>
            <h2>Price: ${item.price}</h2>
            <h3>Quantity: {item.quantity}</h3>
            <h3>Total: ${item.total}</h3>
           
            </div>
            
        ))}
        </div>
  
        </div>
    
 
  
)
}
export default StoreComponent;