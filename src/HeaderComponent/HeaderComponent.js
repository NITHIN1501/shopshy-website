import {Link} from 'react-router-dom';
import './HeaderComponent.css';

const HeaderComponent=()=>{
    return(
        <>
        <div className='navbar'>
            <h1 className='shopy'><span>S</span>hopsy</h1>
            {/* <input type="search" placeholder='search.com' className='search'></input> */}
            <Link to="/" className='Links'>Menswear</Link>
            <Link to="/Womenswear" className='Links'>Womenswear</Link>
            <Link to="/Kidswear" className='Links'>Kidswear</Link>
            <Link to="/Sign" className='Link' >sign in</Link>
            
            <h2 className='value'>0</h2>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQohgaKoBL3y8mummRPj0vLsGVE8tJqdCpkpw&s" className='logo'alt="logo" />
            
            {/* <Link to="/Cart" className='cart'>Cart</Link> */}
            
            
         
            
        </div>
        </>
    )
}
export default HeaderComponent;