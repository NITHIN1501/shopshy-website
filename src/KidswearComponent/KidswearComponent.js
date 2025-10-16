// import React,{useState,useEffect} from 'react';

// import { useNavigate } from "react-router-dom";
//  import './KidswearComponent.css';
// const KidswearComponent = () => { 
    

//  const navigate = useNavigate();
//       const summerSale = () => {
//           navigate("/summersalebutton");
//       }
//     const[data,setData]=useState([]);
//     const[searchTerm, setSearchTerm]=useState("");
   

//     const changeHandler=e=>{
//     setSearchTerm(e.target.value)
//     }
//     const submitHandler=e=>{
//     e.preventDefault();
//     }
    
//   useEffect(() => {
//     fetch('https://dummyjson.com/products/category/tops').then
//     (res=>res.json())
//     .then(json=>setData(json.products))
   

// })
  
        
//     const filteredData=data.filter(item=>
//         item.title.toLocaleLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.price.toString().includes(searchTerm.toLowerCase)

    
// );
  
     

// return(
// <div className='main'>
//     <h1>Kidswear</h1>
//     <form onSubmit={submitHandler}>
//     <input type='text'  className="text" name="searchTerm" value={searchTerm} onChange={changeHandler} placeholder='search'/><br></br>
 
//     </form>
//     <div className='data'>
//     {filteredData.map((item)=>(
//             <div className="images" key={item.id}>
//             <img src={item.images[0]} alt="img" width="300" /> 
           
//             <h2>{item.title}</h2>
//             <p>{item.description}</p>
//             <p>{item.price}</p>
//              <button onClick={summerSale} className='sale'>Great Summer Sale</button>
//               <button className='cart'>Add to cart</button>
           
//             </div>
            
//         ))}
//         </div>
  
//         </div>
    
 
  
// )
// }
// export default KidswearComponent;




import React,{ useState,useEffect}from'react' 
import './KidswearComponent.css'
const KidswearComponent=()=>{
  const [search,Setsearch]=useState("")
  const [cart,Setcart]=useState([])
  const [index, setIndex] = useState(0);

    
  const images = [
  'https://images.unsplash.com/photo-1577387196112-579d95312c6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8NTAlMjUlMjBkaXNjb3VudCUyMG9mZmVyfGVufDB8fDB8fHww',
  'https://images.unsplash.com/photo-1555626906-087b9f27e451?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fHNwZWNpYWwlMjBvZmZlcnN8ZW58MHx8MHx8fDA%3D',
  'https://plus.unsplash.com/premium_photo-1700824490100-f82146b2441f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGF0ZXN0JTIwdHJlbmRpbmclMjBmZXN0aXZhbCUyMG9mZmVycyUyMGluJTIwc2hvcHBpbmclMjBtYWxsfGVufDB8fDB8fHww',
  'https://plus.unsplash.com/premium_photo-1728613749980-cd3e758183df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fDUwJTI1JTIwZGlzY291bnQlMjBvZmZlcnxlbnwwfHwwfHx8MA%3D%3D'
];
  const data=[
    {
      id:1,
      title:"formal dress",
      img:"https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMGRyZXNzfGVufDB8fDB8fHww",
      price:"400/-",
      button:"Add to cart"
    },
    {
      id:2,
      title:"collections",
      img:"https://plus.unsplash.com/premium_photo-1675183690347-662b2f9f3cf7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8a2lkcyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
      price:"999/-",
      button:"Add to cart"
    },{
      id:3,
      title:"shirts",
      img:"https://images.unsplash.com/photo-1495554626159-905646f110da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzfGVufDB8fDB8fHww",
      price:"pack 1999/-",
      button:"Add to cart"
    }
    ,
    {
      id:4,
      title:"trending fashion",
      img:"https://images.unsplash.com/photo-1627055490294-58484fdde055?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzJTIwaW4lMjBzaG9wcGluZyUyMG1hbGx8ZW58MHx8MHx8fDA%3D",
      price:"200/-",
      button:"Add to cart"

    },
    {
      id:5,
      title:"torn shirts",
      img:"https://images.unsplash.com/photo-1593980305574-77a4b3080e89?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzJTIwaW4lMjBzaG9wcGluZyUyMG1hbGx8ZW58MHx8MHx8fDA%3D",
      price:"349/-",
      button:"Add to cart"
    },
    {
      id:6,
      title:"daily wear",
      img:"https://images.unsplash.com/photo-1520591799316-6b30425429aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzJTIwaW4lMjBzaG9wcGluZyUyMG1hbGx8ZW58MHx8MHx8fDA%3D",
      price:"150/-",
      button:"Add to cart"
    },
    {
      id:7,
      title:"jeans",
      img:"https://images.unsplash.com/photo-1572689535562-3c54a15292d3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fGtpZHMlMjBmYXNoaW9uJTIwamVhbnMlMjBpbiUyMHNob3BwaW5nJTIwbWFsbHxlbnwwfHwwfHx8MA%3D%3D",
      price:"700/-",
      button:"Add to cart"
    },
    {
      id:8,
      title:"formals",
      img:"https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQyfHxraWRzJTIwZmFzaGlvbiUyMGplYW5zJTIwaW4lMjBzaG9wcGluZyUyMG1hbGx8ZW58MHx8MHx8fDA%3D",
      price:"4000/-",
      button:"Add to cart"

    },
    {
      id:9,
      title:"coat",
      img:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzF8fGtpZHMlMjBmYXNoaW9uJTIwamVhbnMlMjBpbiUyMHNob3BwaW5nJTIwbWFsbHxlbnwwfHwwfHx8MA%3D%3D",
      price:"999/-",
      button:"Add to cart"
    },
    {
      id:10,
      title:"store",
      img:"https://images.unsplash.com/photo-1615420733289-d8d75ca63946?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODB8fGtpZHMlMjBmYXNoaW9uJTIwamVhbnMlMjBpbiUyMHNob3BwaW5nJTIwbWFsbHxlbnwwfHwwfHx8MA%3D%3D",
      price:"499/-",
      button:"Add to cart"

    },
    {
    id:11,
    title:"casuals",
    img:"https://images.unsplash.com/photo-1520006403909-838d6b92c22e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fGtpZHMlMjBmYXNoaW9uJTIwc2hvcHBpbmclMjBtYWxsfGVufDB8fDB8fHww",
    price:"300/-",
    button:"Add to cart"
    },
    {
      id:12,
      title:"seasonal store",
      img:"https://images.unsplash.com/photo-1542308744-3ff59556ac64?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGtpZHMlMjBmYXNoaW9uJTIwc2hvcHBpbmclMjBtYWxsfGVufDB8fDB8fHww",
      price:"670/-",
      button:"Add to cart"

    },{
      id:13,
      title:"shoes",
      img:"https://plus.unsplash.com/premium_photo-1682435561654-20d84cef00eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2hvZXxlbnwwfHwwfHx8MA%3D%3D",
      price:"2999/-",
      button:"Add to cart"

    },{
      id:14,
      title:"hills",
      img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fHNob2V8ZW58MHx8MHx8fDA%3D",
      price:"999/-",
      button:"Add to cart"

    },{
      id:15,
      title:"sports shoe",
      img:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDZ8fHNob2V8ZW58MHx8MHx8fDA%3D",
      price:"3999/-",
      button:"Add to cart"

    },{
      id:16,
      title:"event purpose",
      img:"https://images.unsplash.com/photo-1556048219-bb6978360b84?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTJ8fHNob2V8ZW58MHx8MHx8fDA%3D",
      price:"2999/-",
      button:"Add to cart"
    },
    {
      id:17,
      title:"logo shirts",
      img:"https://images.unsplash.com/photo-1647664856968-880b8eccd588?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzJTIwdG95c3xlbnwwfHwwfHx8MA%3D%3D",
      price:"200/-",
      button:"Add to cart"
      
    },
    {
      id:18,
      title:"formal shirts",
      img:"https://images.unsplash.com/photo-1562657916-d8ce834d5f50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzfGVufDB8fDB8fHww",
      price:"pack 6999/-",
      button:"Add to cart"
    },
    {
      id:19,
      title:"t-shirt",
      img:"https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGtpZHMlMjBmYXNoaW9uJTIwc2hpcnRzfGVufDB8fDB8fHww",
      price:"299/-",
      button:"Add to cart"
    },
    {
      id:20,
      title:"t-shirts",
      img:"https://plus.unsplash.com/premium_photo-1673356301535-2cc45bcc79e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE5fHxraWRzJTIwZmFzaGlvbiUyMHNoaXJ0c3xlbnwwfHwwfHx8MA%3D%3D",
      price:"pack 2999/-",
      button:"Add to cart"
    },
    {
      id:21,
      title:"formals",
      img:"https://plus.unsplash.com/premium_photo-1661727681674-a03e54baddbb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2lkcyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
      price:"299/-",
      button:"Add to cart"
    },
    {
      id:22,
      title:"coloring shirts",
      img:"https://images.unsplash.com/photo-1585925452553-03549ee41dc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIwfHxraWRzJTIwZmFzaGlvbiUyMHNoaXJ0cyUyMHRveXN8ZW58MHx8MHx8fDA%3D",
      price:"299/-",
      button:"Add to cart"
    } ,
    {
      id:23,
      title:"coloring shirts",
      img:"https://www.beawara.com/cdn/shop/products/1_f8f78d4b-f8d1-48a6-8cfb-a401f8a3a910.jpg?v=1752652320",
      // img:"ttp://images.unsplash.com/photo-1585925452553-03549ee41dc9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIwfHxraWRzJTIwZmFzaGlvbiUyMHNoaXJ0cyUyMHRveXN8ZW58MHx8MHx8fDA%3D",
      price:"299/-",
      button:"Add to cart"
    } 

  ]
//   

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

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.price.includes(search) ||
    item.button.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
     <input
        type="text" className='input' placeholder='Search...'value={search}
        onChange={(e) => Setsearch(e.target.value)}
      />
      <div style={{ textAlign: 'center' }}>
        <img
          src={images[index]}
          alt={`Slide ${index + 1}`}
          style={{ width: '100%', height: '300px',marginTop:"1%"}}
        />
      </div>

     

      <ul>
        {filteredData.map((item) => (
          <div className='list' key={item.id}>
            <li>
              <div className='img'>
                <img src={item.img} alt={item.title} className='image' />
              </div>
              <div>
                <h2 className='title'>{item.title}</h2>
                <h2 className='price'>{item.price}</h2>
                <button className='button' onClick={() => handleClick(item)}>
                  {item.button}
                </button>
                <button className='offers'>special offers</button>
              </div>
            </li>
          </div>
        ))}
      </ul>
    </>
  );
};
export default KidswearComponent;