// import React,{useState,useEffect} from 'react';
// import { useNavigate } from "react-router-dom";
// import  './WomenswearComponent.css';


// const WomemswearComponent=()=>{

//      const[data,setData]=useState([]);
//     const[searchTerm, setSearchTerm]=useState("");
   

//     const changeHandler=e=>{
//     setSearchTerm(e.target.value)
//     }
//     const submitHandler=e=>{
//     e.preventDefault();
//     }
//   useEffect(() => {
    
//     Promise.all([
//      fetch('https://dummyjson.com/products/category/womens-dresses').then(res => res.json()),
//      fetch('https://dummyjson.com/products/category/womens-shoes').then(res => res.json()),
//         fetch('https://dummyjson.com/products/category/womens-watches').then(res => res.json())
      
//     ])
//     .then(([dressesData, shoesData,WatchesData]) => {
      
//       setData([...dressesData.products, ...shoesData.products,...WatchesData.products]);
//     })
//     .catch(error => console.error("Fetch error:", error));
//   }, []);
        
//     const filteredData=data.filter(item=>
//         item.title.toLocaleLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.price.toString().includes(searchTerm.toLowerCase)

    
// );

//     const navigate = useNavigate();
//     const summerSale = () => {
//         navigate("/summersalebutton");
//       };
//     return(
//         <>

//         <div className='main'>
//     <h1>Womens wear</h1>
//     <form onSubmit={submitHandler}>
//     <input type='text' className='text' name="searchTerm" value={searchTerm} onChange={changeHandler} placeholder='search'/><br></br>
 
//     </form>
//     <div className='data'>
//     {filteredData.map((item)=>(
//             <div className="images" key={item.id}>
//             <img src={item.images[0]} alt="img" width="300" /> 
           
//             <h2>{item.title}</h2>
//             <p>{item.description}</p>
//             <p>{item.price}</p>
//             <button onClick={summerSale}>Great Summer Sale</button>
//             <button className='cart'>Add to cart</button>
           
            
           
//             </div>
            
//         ))}
//         </div>
  
//         </div>
    
//        </>
//        )
//     }
       
       
        
        
        
// export default WomemswearComponent;

import React,{useState,useEffect} from 'react'
import  './WomenswearComponent.css';
const App=()=>{
  const[search,setsearch]=useState("");
  const[cart,Setcart]=useState([]);
  const[index,Setindex]=useState(0);
  const images=[
    'https://images.unsplash.com/photo-1546502208-81d149d52bd7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fHNhbGVzfGVufDB8fDB8fHww',
     'https://plus.unsplash.com/premium_photo-1728316196288-8ca7eb5a7762?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fGRpc2NvdW50fGVufDB8fDB8fHww',
    'https://images.unsplash.com/photo-1572584642822-6f8de0243c93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGRpc2NvdW50fGVufDB8fDB8fHww',
     'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGlzY291bnR8ZW58MHx8MHx8fDA%3D'
  ]
  const data=[
    {
      id:1,
      title:"daily wear",
      img:"https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29tZW4lMjBzaG9wcGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      price:"pack 9999/-",
      button:"Add to cart"
    },
    {
      id:2,
      title:"hand bags",
      img:"https://images.unsplash.com/photo-1600007772964-e06f2fc61b64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHdvbWVuJTIwc2hvcHBpbmd8ZW58MHx8MHx8fDA%3D",
      price:"499/-",
      button:"Add to cart"
    },
    {
     id:3,
      title:"cosmotics",
      img:"https://images.unsplash.com/photo-1577056922520-e74b8fa38006?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHdvbWVuJTIwc2hvcHBpbmd8ZW58MHx8MHx8fDA%3D",
      price:"399/-",
      button:"Add to cart" 
    },
    {
      id:4,
      title:"formals",
      img:"https://images.unsplash.com/photo-1728889853091-b6a779f502a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjQwfHx3b21lbiUyMHNob3BwaW5nfGVufDB8fDB8fHww",
      price:"2999/-",
      button:"Add to cart"
    },
    {
      id:5,
      title:"dress",
      img:"https://images.unsplash.com/photo-1752653425039-cf1ff22d61bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fHdvbWVuJTIwc2hvcHBpbmd8ZW58MHx8MHx8fDA%3D",
      price:"1999/-",
      button:"Add to cart"
    },
    {
      id:6,
      title:"",
      img:"https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"599/-",
      button:"Add to cart"
    },
    {
      id:7,
      title:"fashion",
      img:"https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjQxfHxjbG90aGluZ3xlbnwwfHwwfHx8MA%3D%3D",
      price:"699/-",
      button:"Add to cart"
    },
    {
      id:8,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:9,
      tilte:"",
      img:"https://plus.unsplash.com/premium_photo-1675186049366-64a655f8f537?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"499/-",
      button:"Add to cart"
    },
    {
      id:10,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:11,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:12,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:13,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:14,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:15,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:16,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:17,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:18,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:19,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:20,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:21,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
    {
      id:22,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
    },
   {
    id:23,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
   },
   {
    id:24,
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
   },
   {
    id:25,
      title:"formal shoe",
      img:"https://plus.unsplash.com/premium_photo-1673367751771-f13597abadf3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fGZvb3R3ZWFyfGVufDB8fDB8fHww",
      price:"1999/-",
      button:"Add to cart"
   }


  ]
    useEffect(() => {
        const timer = setInterval(() => {
          Setindex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
        }, 3000);
        return () => clearInterval(timer);
      }, [images.length]);

  const handleClick = (item) => {
    Setcart([...cart, item]);
    console.log("Cart:", [...cart, item]);
  };
   const filteredData = data.filter(item =>
  (item.title || "").toLowerCase().includes(search.toLowerCase()) ||
  (item.price || "").includes(search) ||
  (item.button || "").toLowerCase().includes(search.toLowerCase())
  // (item.title || "").toLowerCase().includes(cart.toLowerCase())||
  // (item.price || "").includes(cart)||
  // (item.button || "").toLowerCase().includes(cart.toLowerCase())
  
  
);


  return(
    <>
     <input type="text"  name="search" className='input' value={search} onChange={(e)=>{setsearch(e.target.value);Setcart(e.target.value)}} placeholder='search'/>
     <div style={{ textAlign: 'center' }}>
        <img
          src={images[index]}
          alt={`Slide ${index + 1}`}
          style={{ width: '100%', height: '300px',marginTop:"1%"}}
        />
      </div>
    
    
    
    
    <ul>
      {filteredData.map(item=>(
        <div className='list'>
       
        <li key={item.id} >
          <div className='img'>
          <img src={item.img} alt={item.title} className='image' handleClick={handleClick}/>
          </div>
          <div>
          <h2 className='title'>{item.title}</h2>
          <h2 className='price'>{item.price}</h2>
          <h2 className='button' onClick={()=>handleClick(item)}>{item.button}</h2>
          </div>
    
          
        </li>
        </div>


      ))
      }
    </ul>
    </>
  )
}
export default App;