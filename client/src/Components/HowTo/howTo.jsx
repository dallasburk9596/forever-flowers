import React from "react";
import Banner from "../Banner/banner";
import Image from "react-bootstrap/Image";
import LiveFlowers from "../../assets/Images/LiveFlowers/liveBouquets.jpg";
import DriedFlowers from "../../assets/Images/CuteDriedSetUps/driedleaves.jpg";
import LoveYours from "../../assets/Images/CuteDriedSetUps/loveyourself.jpg";
import "./howTo.css";

function HowTo() {
  return (
    <>
      <Banner />
      <br />
      <section className="body">
        <header className="works-title">How It Works</header>
        <hr />
        <br />
        <section className="tainer1 p-5 mb-4 rounded-3">
          <h2 className="heads1">
            <u>Live Flowers</u>
          </h2>

          <br />
          <div id="photo1">
            <Image src={LiveFlowers} className="img" thumbnail />
          </div>
          <p className="flowers">
            <br />
            <br />
            If you would like<br/> to send us
            fresh flowers, <br />
            we would suggest buying priority <br />mailing package boxes 
            and sending them<br />
            overnight.
            
            We recommend shipping within the
            first
            <br /> four days after purchasing
            
            for the highest amount of flowers.
            <br />
            <br />
          </p>
        </section>

        <section className="tainer2 p-5 mb-4 rounded-3">
          <h2 className="heads2">
            <u>Dried Flowers</u>
          </h2>
          <br />
          <div id="photo2">
            <Image src={DriedFlowers} className="img" thumbnail />
          </div>
          <p className="dried">
            {" "}
            We also accept dried<br /> flowers.
            
            We recommend <br />sending your pressed
            flowers in<br /> a padded envelope,
       
            or in a tupperware<br /> inside of a box for less risk of damage to your flowers.
          </p>
        </section>

        <br />
        <br />
        <section className="tainer1 p-5 mb-4 rounded-3">
          <h1 className="heads1 display-5 fw-bold">
            <u>Extras</u>
          </h1>
          <div id="photo3">
            <Image src={LoveYours} className="img" thumbnail />
          </div>
          <br />
          <br />
          <br />
          <p className="extras">
            We accept all sorts <br />of
            momentos,
            
            literally any <br />that you want added to your setting.
            <br />
            <br />
            We accept pieces of cloth from wedding dresses,
            <br /> we accept feathers, bones, stones, dried butterflies.
            <br />
            Anything you can think of, we can create beauty out of.
          </p>
        </section>
      </section>
    </>
  );
}

export default HowTo;
