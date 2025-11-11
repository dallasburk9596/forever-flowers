import React from "react";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Container from "react-bootstrap/esm/Container";
import "./upload.css";


// This goes with the commented out input code on line 79
// -----------------------------------------------------
// const fields = [
//   { name: "firstName", label: "First Name" },
//   { name: "lastName", label: "Last Name" },
//   { name: "email", label: "Email" },
//   { name: "address", label: "Address" },
//   { name: "city", label: "City" },
//   { name: "state", label: "State" },
//   { name: "zip", label: "Zip" },
//   { name: "comments", label: "Comments" },
// ];

function Upload() {
  
    const [formData, setFormData] = useState({
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      // file: null,
      comments: "",
    });

  const navigate = useNavigate();
   const [resMessage, setResMessage] = useState("");




    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await fetch("http://localhost:3000/api/upload/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),

        });
        // This is for the message that pops up after the order was successfully submitted
        console.log(res.ok)

        if (res.ok === false) {
          throw new Error("Failed to upload!");
      
        } else { 
          // setResMessage(`Your info was uploaded: ${data.firstName}`);
          console.log(resMessage)
          alert("Your Upload was Successful!")
          navigate("/");
        }
        
      } catch (err) {
        console.error("Error uploading Catch:", err);
        alert("Failed to upload")
      }
    };

  return (
    <>
      {/* This is another way to do the inputs */}
      {/* --------------------------------------- */}
      {/* <form onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            type="text"
            name={field.name}
            id={field.name}
            value={formData[field.name]}
            onChange={handleChange}
          />
        </div>
      ))}
     */}
      <h1
        style={{
          color: "rgb(0, 0, 0)",
          textAlign: "center",
          fontSize: "50px",
          fontWeight: "bolder",
          marginTop: "50px",
          textShadow: "2px 2px 4px #ffffff",
        }}
      >
        Upload your files here and enter any other info you want us to know
      </h1>
      <Container>
        <form
          className="formBox"
          onSubmit={handleSubmit}
          style={{
            border: "4mm ridge black",
            margin: "50px 150px  50px",
            padding: "50px",
          }}
        >
          {/* this is row1 */}
          <Row>
            <Col>
              <label>First Name</label>
              <br />
              <input
                name="firstName"
                onChange={handleChange}
                value={formData.firstName}
                required
                placeholder="Enter first name"
                style={{ borderRadius: "5px" }}
              />
            </Col>

            <Col>
              <label>Last Name</label>
              <br />
              <input
                name="lastName"
                onChange={handleChange}
                value={formData.lastName}
                required
                placeholder="Enter last name"
                style={{ borderRadius: "5px" }}
              />
            </Col>

            <Col>
              <label>Email</label>
              <br />
              <input
                name="email"
                type="email"
                onChange={handleChange}
                value={formData.email}
                required
                placeholder="email@example.com"
                style={{ borderRadius: "5px" }}
              />
            </Col>
          </Row>
          <br />
          {/* this is row 2 */}
          <Row>
            <Col>
              <label>Address</label>
              <br />
              <input
                name="address"
                onChange={handleChange}
                value={formData.address}
                required
                placeholder="address"
                style={{ borderRadius: "5px", width: "28vw" }}
              />
            </Col>
          </Row>
          <br />
          {/* this is row3 */}
          <Row>
            <Col>
              <label>City</label>
              <br />
              <input
                name="city"
                onChange={handleChange}
                value={formData.city}
                required
                placeholder="city"
                style={{ borderRadius: "5px" }}
              />
            </Col>

            <Col>
              <label>State</label>
              <br />
              <input
                name="state"
                onChange={handleChange}
                value={formData.state}
                required
                placeholder="state"
                style={{ borderRadius: "5px" }}
              />
            </Col>

            <Col>
              <label>Zip Code</label>
              <br />
              <input
                name="zip"
                onChange={handleChange}
                value={formData.zip}
                required
                placeholder="zip"
                style={{ borderRadius: "5px" }}
              />
            </Col>
          </Row>
          <br />
          {/* this is row4 */}
          <Row>
            <Col>
              {/* this is for the files it's just for looks right now because we can't download the file yet and save in mongoDB*/}
              <Form.Group controlId="formFileMultiple" className="mb-3">
                <Form.Label>Choose your files you'd like us to use:</Form.Label>
                <Form.Control type="file" multiple />
              </Form.Group>
            </Col>
          </Row>
          <br />
          {/* this is row5 */}
          <Row>
            <Col>
              <label>Comments:</label>
              <br />
              <textarea
                name="comments"
                onChange={handleChange}
                value={formData.comments}
                required
                style={{ width: "45vw", borderRadius: "10px" }}
              />
              <br />
            </Col>
          </Row>
          <br />
          <button
            type="submit"
            style={{
              backgroundColor: "pink",
              borderRadius: "5px",
              padding: "10px",
            }}
          >
            Submit
          </button>
        </form>
      </Container>
    </>
  );
}

export default Upload;
