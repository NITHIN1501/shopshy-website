import React,{useState,useEffect} from 'react';
import './FurnitureComponent.css';
const FurnitureComponent = () => {
    
    const[data,setData]=useState([]);
    const[searchTerm, setSearchTerm]=useState("");
   

    const changeHandler=e=>{
    setSearchTerm(e.target.value)
    }
    const submitHandler=e=>{
    e.preventDefault();
    }

    useEffect(()=>{
        fetch('https://dummyjson.com/products/category/furniture').then
        (res=>res.json())
        .then(json=>setData(json.products));
},[]);
        
    const filteredData=data.filter(item=>
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title.toLocaleLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.price.toString().includes(searchTerm.toLowerCase)

    
);
  

return(
<div className='main'>
    <h1>Furniture Details</h1>
    <form onSubmit={submitHandler}>
    <input type='text' name="searchTerm"  className="text" value={searchTerm} onChange={changeHandler} placeholder='search'/><br></br>
 
    </form>
    <div className='data'>
    {filteredData.map((item)=>(
            <div className="images" key={item.id}>
            <img src={item.images[0]} alt="img" width="200"/> 
           

            <h1>{item.brand}</h1>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p>{item.price}</p>
           
            </div>
            
        ))}
        </div>
  
        </div>
    
 
  
)
}
export default FurnitureComponent;