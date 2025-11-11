import ThankyouFlower from "../../assets/Images/CuteDriedSetUps/thankYou2.jpg";
import "./thankYou.css";

function ThankYou() {
  return (
    <>
      <h1 className="heading"
  >THANK YOU FOR SHOPPING WITH US</h1>
      <img
        src={ThankyouFlower}
        className="thanks"
        alt="flowers with thank you card
      "
      />
      <p className="donate1">
        5% of our proceeds go to St.Jude's Children's Research Hospital & 5%
        also goes to Autism Society of Nebraska
      </p>
    </>
  );
}

export default ThankYou;
