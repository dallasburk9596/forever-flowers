import React from 'react';
import Footer from '../Footer/footer';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import InputGroup from 'react-bootstrap/InputGroup';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import './checkout.css';
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import { BsCreditCard } from "react-icons/bs";
import { Link } from "react-router-dom";






function Checkout() {


  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Address: "",
    Address2: "",
    City: "",
    State: "",
    Zip: "",
    NameOnCard: "",
    cc: "",
    Expiration: "",
    cvv: ""
  });
  const [users, setUsers] = useState([]);
  const [resMessage, setResMessage] = useState("");
  const [editingUserId, setEditingUserId] = useState(null);
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchUsers = async (id) => {
    const res = await fetch(`http://localhost:3000/api/users/${id}`);
    const data = await res.json();
    setUsers(data);
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/users/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const newUser = await res.json();
      setUsers([newUser])
      setResMessage(`User created: ${newUser.FirstName}`);
      setFormData({
        FirstName: "",
        LastName: "",
        Email: "",
        Address: "",
        Address2: "",
        City: "",
        State: "",
        Zip: "",
        NameOnCard: "",
        cc: "",
        Expiration: "",
        cvv: "",

      });
      return true;
    } catch (err) {
      console.error("Error creating user:", err);
      setResMessage("Failed to save billing information.")
      return false;
    }
    // navigate('/confirmation')
  };

  const handleEdit = (user) => {
    setEditingUserId(user._id);
    setFormData({
      FirstName: user.FirstName,
      LastName: user.LastName,
      Email: user.Email,
      Address: user.Address,
      Address2: user.Address2,
      City: user.City,
      State: user.State,
      Zip: user.Zip,
      NameOnCard: user.NameOnCard,
      cc: user.cc,
      Expiration: user.Expiration,
      cvv: user.cvv
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {

      await fetch(`http://localhost:3000/api/users/${editingUserId}`, {

        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setResMessage("User updated.");

      setEditingUserId(null);

      setFormData({
        FirstName: "",
        LastName: "",
        Email: "",
        Address: "",
        Address2: "",
        City: "",
        State: "",
        Zip: "",
        NameOnCard: "",
        cc: "",
        Expiration: "",
        cvv: "",
      });

      fetchUsers();
    } catch (err) {
      console.error("Error updating user:", err);
      setResMessage("Failed to update selected user.");
    }
  };

  const handleDelete = async (id) => {
    try {

      await fetch(`http://localhost:3000/api/users/${id}`, {
        method: "DELETE",
      });

      setResMessage("User was deleted.");

      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
      setResMessage("Failed to delete user. The user was too strong.");
    }
  };

  // useEffect(() => {
  //   fetchUsers();
  // }, []);



  return (
    <>
      <br /><br />




      <div className="flex">
        <div className="container-md ">
          <div className="row">
            <div className="col-sm-8">
              <Container fluid="lg" className="container1">
                <Card className="dallasCard">
                  <h3 className="checkoutHeader">Billing Address</h3>
                  <Form action="" method="get" onSubmit={editingUserId ? handleUpdate : handleSubmit}>
                    <Row>
                      <Col>

                        <Form.Control
                          name="FirstName"
                          placeholder="First name"
                          onChange={handleChange}
                          value={formData.FirstName}
                          type="text"
                          required />
                      </Col>
                      <Col>

                        <Form.Control
                          name="LastName"
                          placeholder="Last name"
                          onChange={handleChange}
                          value={formData.LastName}
                          type="text"
                          required />
                      </Col>
                    </Row>
                    <br />

                    <InputGroup className="mb-3">
                      <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
                      <Form.Control
                        placeholder="email"
                        aria-label="email"
                        aria-describedby="basic-addon1"
                        name="Email"
                        type="text"
                        onChange={handleChange}
                        value={formData.Email}

                        required
                      />
                    </InputGroup>


                    <Form.Group className="mb-3" controlId="formGridAddress1">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        name="Address"
                        onChange={handleChange}
                        value={formData.Address}
                        type="text"
                        placeholder="1234 Main St"
                        required />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formGridAddress2">
                      <Form.Label>Address 2</Form.Label>
                      <Form.Control
                        name="Address2"
                        onChange={handleChange}
                        value={formData.Address2}
                        type="text"
                        placeholder="Apartment, studio, or floor" />
                    </Form.Group>

                    <Row className="mb-3">
                      <Form.Group as={Col} controlId="formGridCity" >
                        <Form.Label>City</Form.Label>
                        <Form.Control
                          name="City"
                          onChange={handleChange}
                          value={formData.City}
                          type="text"
                          required
                        />
                      </Form.Group>

                      <Form.Group as={Col} controlId="formGridState">
                        <Form.Label>State</Form.Label>
                        <Form.Select
                          name="State"
                          onChange={handleChange}
                          value={formData.State}
                          type="text"
                          required>
                          <option value="">Choose...</option>
                          <option value="Alabama">Alabama</option>
                          <option value="Alaska">Alaska</option>
                          <option value="Arizona">Arizona</option>
                          <option value="Arkansas">Arkansas</option>
                          <option value="California">California</option>
                          <option value="Colorado">Colorado</option>
                          <option value="Connecticut">Connecticut</option>
                          <option value="Delaware"> Delaware</option>
                          <option value="Florida">Florida</option>
                          <option value="Georgia">Georgia</option>
                          <option value="Hawaii">Hawaii</option>
                          <option value="Idaho">Idaho</option>
                          <option value="Illinois">Illinois</option>
                          <option value="Indianna">Indianna</option>
                          <option value="Iowa">Iowa</option>
                          <option value="Kansas">Kansas</option>
                          <option value="Kentucky">Kentucky</option>
                          <option value="Louisiana">Louisiana</option>
                          <option value="Maine">Maine</option>
                          <option value="Maryland<">Maryland</option>
                          <option value="Massachusetts">Massachusetts</option>
                          <option value="Michigan">Michigan</option>
                          <option value="Minnesota">Minnesota</option>
                          <option value="Mississippi">Mississippi</option>
                          <option value="Missouri<">Missouri</option>
                          <option value="Montana">Montana</option>
                          <option value="Nebraska">Nebraska</option>
                          <option value="Nevada">Nevada</option>
                          <option value="New Hamshire">New Hamshire</option>
                          <option value="New Jersey">New Jersey</option>
                          <option value="New Mexico">New Mexico</option>
                          <option value="New York">New York</option>
                          <option value="North Carolina">North Carolina</option>
                          <option value="North Dakota">North Dakota</option>
                          <option value="Ohio<">Ohio</option>
                          <option value="Oklahoma">Oklahoma</option>
                          <option value="Oregan">Oregan</option>
                          <option value="Pennsylvania">Pennsylvania</option>
                          <option value="Rhoad Island">Rhoad Island</option>
                          <option value="South Carolina">South Carolina</option>
                          <option value="South Dakota">South Dakota</option>
                          <option value="Tennessee">Tennessee</option>
                          <option value="Texas">Texas</option>
                          <option value="Utah">Utah</option>
                          <option value="Vermont">Vermont</option>
                          <option value="Virgina">Virgina</option>
                          <option value="Washington">Washington</option>
                          <option value="West Virgina">West Virgina</option>
                          <option value="Wisconsin">Wisconsin</option>
                          <option value="Wyoming">Wyoming</option>


                        </Form.Select>
                      </Form.Group>

                      <Form.Group as={Col} controlId="formGridZip" >
                        <Form.Label>Zip</Form.Label>
                        <Form.Control
                          name="Zip"
                          onChange={handleChange}
                          value={formData.Zip}
                          type="text"
                          required
                        />
                      </Form.Group>
                    </Row>


                    <hr></hr>

                    <Col xs="auto" className="my-1">
                      <Form.Check
                        type="checkbox"
                        id="autoSizingCheck2"
                        label="Shipping address is the same as my billing address"
                      />
                      <Form.Check
                        type="checkbox"
                        id="autoSizingCheck2"
                        label="Save this information for next time"
                      />
                    </Col>

                    <hr></hr>

                    <h4>Payment</h4>

                    <Col sm={10}>
                      <Form.Check
                        type="radio"
                        label="Credit card"
                        name="formHorizontalRadios"
                        id="formHorizontalRadios1"
                      />
                      <Form.Check

                        type="radio"
                        label="Debit card"
                        name="formHorizontalRadios"
                        id="formHorizontalRadios2"
                      />
                      <Form.Check

                        className="payPal"
                        type="radio"
                        label="PayPal"
                        name="formHorizontalRadios"
                        id="formHorizontalRadios3"
                      />

                    </Col>
                    <br />
                    <Row>
                      <Col>
                        <h5>Name on card</h5>
                        <Form.Control name="NameOnCard"
                          onChange={handleChange}
                          value={formData.NameOnCard}

                          placeholder='Full name as displayed on card'
                          required
                          style={{ width: "84%" }}
                        />

                      </Col>
                      <Col>
                        <h5>Credit card number <BsCreditCard /></h5>
                        <Form.Control
                          name="cc"
                          type="number"
                          onChange={handleChange}
                          value={formData.cc}
                          required
                          style={{ width: "84%" }}
                        />

                      </Col>
                    </Row>

                    <Row>
                      <Col>
                        <h5>Expiration</h5>
                        <Form.Control
                          name="Expiration"
                          onChange={handleChange}
                          value={formData.Expiration}
                          type="Date"
                          required
                          style={{ width: "45%" }}
                        />
                      </Col>
                      <Col>
                        <h5>CVV</h5>

                        <Form.Control
                          name="cvv"
                          onChange={handleChange}
                          value={formData.cvv}
                          type="number"
                          required
                          style={{ width: "45%" }}

                        />

                      </Col>
                    </Row>
                    <hr></hr>

                    <div className="d-grid gap-2">











                      {/* <Button
                    
                        variant="primary"
                        size="lg"
                        type="submit"
                        onClick={handleSubmit}
                      >
                        {editingUserId ? "Confirm" : "Continue to checkout"}
                      </Button>  */}





                      <Button
                        size="lg"
                        variant="primary"
                        onClick={handleShow}>
                        Continue to checkout
                      </Button>




                      <Modal
                        show={show}
                        onHide={handleClose}

                        centered

                      >
                        <Modal.Header closeButton>
                          <Modal.Title>Please Confirm Your Order</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>

                          <p>{formData.FirstName}  {formData.LastName}</p>
                          <p>Email:<br />{formData.Email}</p>
                          <p>Address:<br />{formData.Address}</p>
                          <p>Address2:<br />{formData.Address2}</p>
                          <p>City:<br />{formData.City}</p>
                          <p>State:<br />{formData.State}</p>
                          <p>Zip Code:<br />{formData.Zip}</p>
                          <p>Name On Card:<br />{formData.NameOnCard}</p>
                          <p>Credit Card:<br />{formData.cc}</p>
                          <p>Expiration:<br />{formData.Expiration}</p>
                          <p>CVV:<br />{formData.cvv}</p>


                          {resMessage && <p>{resMessage}</p>}
                        </Modal.Body>
                        <Modal.Footer>

                          {/* <Link to="/thankyou">  */}
                         <Button
                            size="lg"
                            type="submit"
                            variant="dark"
                            onClick={async ()=> {
                              const success = await handleSubmit();
                              if(success){
                                navigate("/thankYou")
                              }
                            }}



                          >

                            Confirm
                          </Button>
                           {/* </Link>  */}

                          <Button
                            variant="dark"
                            onClick={handleClose}
                            size="lg"
                          >
                            Edit
                          </Button>


                        </Modal.Footer>
                      </Modal>
                    </div>

                  </Form>
                </Card>
              </Container>

            </div>
          </div>
        </div>
      </div >







      <Footer />

    </>
  )
}

export default Checkout