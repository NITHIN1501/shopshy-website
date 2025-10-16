 import React,{useState,useEffect} from 'react'
 import './MenswearComponent.css'
 
 
 const App=()=>{
  const [search,setsearch]=useState("");
  const [cart,Setcart]=useState([]);
  const [index, setIndex] = useState(0);
  const images=[
    'https://images.unsplash.com/photo-1572584642822-6f8de0243c93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGRpc2NvdW50fGVufDB8fDB8fHww',
    'https://images.unsplash.com/photo-1526178613552-2b45c6c302f0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGlzY291bnR8ZW58MHx8MHx8fDA%3D',
    'https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGlzY291bnR8ZW58MHx8MHx8fDA%3D',
    'https://plus.unsplash.com/premium_photo-1670509045675-af9f249b1bbe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fG9mZmVyfGVufDB8fDB8fHww'
  ]
  const data=[
    {
      id:1,
      title:"t-shirt",
      img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"499/-",
      button:"Add to cart"

    },
    
    {
      id:2,
      title:"traditional",
      img:"https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"1299/-",
      button:"Add to cart"
    },
    {
      id:3,
      title:"cotton cloths",
      img:"https://images.unsplash.com/photo-1592876569776-12718fae30f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEwfHxtZW4lMjBjbG90aHN8ZW58MHx8MHx8fDA%3D",
      price:"pack 7999/",
      button:"Add to cart"
    },
    {
      id:4,
      title:"daily wear",
      img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"299/-",
      button:"Add to cart"
    },
    {
      id:5,
      title:"swaters",
      img:"https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njd8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"599/-",
      button:"Add to cart"
    },
    {
      id:6,
      title:"t-shirts",
      img:"https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2xvdGhpbmd8ZW58MHx8MHx8fDA%3D",
      price:"pack 4999/-",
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
      title:"marragie occasion",
     img:"https://plus.unsplash.com/premium_photo-1682090778813-3938ba76ee57?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGNsb3RoaW5nfGVufDB8fDB8fHww",
      price:"4999/-",
      button:"Add to cart"
    },
    {
      id:9,
      title:"shirt",
      img:" https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

      price:"",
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
      title:"",
      img:"",
      price:"",
      button:"Add to cart"
   }

  ]
  useEffect(() => {
      const timer = setInterval(() => {
        setIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
      }, 3000);
      return () => clearInterval(timer);
    }, [images.length]);


  const handleClick = (item) => {
    Setcart([...cart, item]);
    console.log("Cart:", [...cart, item]);
  };
  const filteredData=data.filter(item=>
   item.title.toLowerCase().includes(search.toLowerCase())||
   item.price.includes(search)||
   item.button.toLowerCase().includes(search.toLowerCase())
  //  item.title.toLowerCase().includes(cart.toLowerCase())||
  //  item.price.includes(cart)||
  //  item.button.toLowerCase().includes(cart.toLowerCase())

  )
 return(
    <>
    <input type="text" name="search" className='input' value={search} onChange={(e)=>{setsearch(e.target.value);Setcart(e.target.value)}} placeholder='search' />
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
      <li key={item.id}>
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
      ))}
     
    </ul>


</>
  )
}
export default App;