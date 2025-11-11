import Card from "react-bootstrap/Card";
import BethPic from "../../assets/Images/Developers/bethpic.jpg";
import SabrenaPic from "../../assets/Images/Developers/developerFlower.jpg";
import DallasPic from "../../assets/Images/Developers/dallasPic.jpg";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Banner from "../Banner/banner";
import Button from 'react-bootstrap/Button';
import { GoCodeOfConduct } from "react-icons/go";
import "./contactUs.css";

function ContactUs() {
  return (
    <>
      <Banner />
      <br/>
      {/* <div id="frame"> */}
        <Container className="py-5">
          <Row className="justify-content-center mb-4">
            <h1 className="text-center"  style={{ color: "rgb(0, 0, 0)", fontSize: "100px",  textShadow: "2px 2px 4px white", fontWeight: "bolder" }}>Meet The Team</h1>
        </Row>
        
          <div id="frame">
          <Row className="justify-content-center w-100">
            {/* Beth card */}
            <Col
              xs={12}
              sm={6}
              md={4}
              className="d-flex justify-content-center mb-4"
            >
              <Card style={{ width: "18rem" }} className="cardB">
                <Card.Img variant="top" src={BethPic} />
                <Card.Body>
                  <Card.Title><u>Hi I'm Beth-Anne</u></Card.Title>
                  <Card.Text>
                   Life is good and it's only getting better!
                  </Card.Text>
                  <p className="email"><u>B.Riskowski13@gmail.com</u></p>
                </Card.Body>
              </Card>
            </Col>

            {/* Sabrena card */}
            <Col
              xs={12}
              sm={6}
              md={4}
              className="d-flex justify-content-center mb-4"
            >
              <Card style={{ width: "18rem" }} className="cardS">
                <Card.Img variant="top" src={SabrenaPic} />
                <Card.Body>
                  <Card.Title><u>Hi I'm Brena</u></Card.Title>
                  <Card.Text>
                    You can call me Flower, if you want to.

                  
                  </Card.Text>
                  <p className="email"><u>brenaflower999@gmail.com</u></p>
                </Card.Body>
              </Card>
            </Col>

            {/* Dallas card */}
            <Col
              xs={12}
              sm={6}
              md={4}
              className="d-flex justify-content-center mb-4"
            >
              <Card style={{ width: "18rem" }} className="cardD">
                <Card.Img variant="top" src={DallasPic} />
                <Card.Body>
                  <Card.Title><u>Hi I'm Dallas</u></Card.Title>
                  <Card.Text>
                    I'm a Full-Stack web Developer! 
                  </Card.Text>
                  <p className="email"><u>DallasBurk27@gmail.com</u></p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </Container>
      <h3 className="donateTag">
        <h3 className="cardE"><u><b>We love making beautiful things.</b></u>
        <br/>
        <br/><u><b>We love our community.</b></u> 
        <br/>
        <br/><u><b>We pay it forward by giving back.</b></u>
        <br/> 
        <br /><p className="smaller">For every order that you make we donate 
        <br/>5% to the St.Jude's Children's Research Hospital 
        <br/>and another 5% to the Autism Society of Nebraska.
        <br/>
        <br/>
        You can donate an additional ten dollars
        <br/> by clicking this button!
        </p>
        <br/>
      
        <Button variant="secondary" size="lg" className="arrangeButton">
          Donate Now!
          <br />
          <GoCodeOfConduct />
        </Button>        
        </h3>
        </h3>
    </>
  );
}

export default ContactUs;
