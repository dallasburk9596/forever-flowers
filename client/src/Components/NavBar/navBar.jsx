import './navBar.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';
import { TbShoppingCartHeart } from "react-icons/tb";
import { Link, NavLink } from 'react-router-dom';


function NavBar() {
  const navigate = useNavigate()

    return (
      <>
   
  <Navbar sticky="top" className="Navbar">
        {/* <Container className="NavBar"> */}
          <Link to="/" id="NavBar" onClick={() => navigate('/')}><u>Home</u></Link>
          <Nav className="me-auto">
            <Link to="/arrangements" id="NavBar" onClick={() => ('arrangements')}><u>Arrangements</u></Link>
      
            <Link to="/howTo" id="NavBar" onClick={() => ('howTo')}><u>How To</u></Link>
            <Link to="/contactUs"id="NavBar" onClick={('contactUs')}><u>Contact Us</u></Link>
            <Link to="/checkout" id="NavBar" onClick={() => navigate('/checkout')}><u>Check Out</u></Link>
      
      <Link to="/cart" className="cart" onClick={() => navigate('/cart')}><u>Cart<TbShoppingCartHeart /></u></Link>
          </Nav>
        {/* </Container> */}

      </Navbar>

   
       
    
      </>
    )
  }
  
  export default NavBar