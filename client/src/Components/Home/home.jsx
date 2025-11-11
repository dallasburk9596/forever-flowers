import Carousel from "../Carousel/carousel";
import Button from "react-bootstrap/Button";
import Banner from "../Banner/banner";
import { IoFlowerOutline } from "react-icons/io5";
import { FcLikePlaceholder } from "react-icons/fc";

import { Link } from "react-router-dom";

import "./home.css";


function Home() {
  return (
    <>
      <Banner />
      <br />
      <br />
      <section className="body">
      <header className="home-title">Who We Are</header>
      <hr />

      <section className="main-section">
       <p>Forever Flowers is dedicated to taking the precious moments and memories
        of life, and preserving them for years to come.
        <br />
        <br />
        We have taken a lifelong passion for flowers and chosen to immortialize
        them, along with the memories they hold.
        <br />
        <br />
        We create beautiful decorations for your household and honor the
        beautiful moments that life brings.
        <br />
        <br />
        What once was lost to time, <br />
            is now treasured forever.</p>
          <br/>
        <Link to="/howTo">
          <Button
            variant="secondary"
            className="arrangeButton"
            size="lg"
              active
              
          >
              Send Us Your Flowers
              <br/>
              <IoFlowerOutline />
          </Button>
        </Link>  
      </section>
      <br />
      <br />
      <hr />

      <div className="bg-img2">
        <div className="text2">Moments Immortalized</div>
      </div>

      <hr />
      
      <Carousel />

          
      <section className="explore">
        <p>Feel free to explore..</p>
        <Link to="/arrangements">
          <Button
            variant="secondary"
            className="arrangeButton"
            size="lg"
              active
              
          >
              What We Do
              <br />
              <FcLikePlaceholder />

          </Button>
        </Link>
        </section>
       
       
      </section>
   
    </>
  );
}

export default Home;
