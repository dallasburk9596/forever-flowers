import { useState } from "react";
import { useNavigate } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import axios from "axios";

function Payment() { 
  const [show, setShow] = useState(false);
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      productName: productName,
      price: price,
      totalAmount: totalAmount,
    };
    axios
      .post("http://localhost:3000/api/info", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        console.log(response.data);
       
      });
    setShow(false);
    setProductName("");
    setPrice("");
    setTotalAmount("");
 
  };
  return (
    <>
      <Button variant="primary" onClick={() => setShow(true)}>
        Custom Width Modal
      </Button>

      <Modal
        show={show}
        onHide={() => setShow(false)}
        dialogClassName="modal-90w"
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="example-custom-modal-styling-title">
            Confirm Your Order
          </Modal.Title>
        </Modal.Header>
              <Modal.Body>
              <div className="cart">
        <div>
          <h1>Your Cart Items</h1>
        </div>
        <div className="cartItems">
          {PRODUCTS.map((product) => {
            if (cartItems[product.id] !== 0) {
              return <CartItem key={product.id} data={product} />;
            }
          })}
        </div>
        {totalAmount > 0 ? (
          <div className="checkout">
            <p>Subtotal: ${totalAmount}</p>
            <button onClick={() => navigate("/")}>Continue Shopping</button>
            <button
              style={{ paddingTop: "30px" }}
              onClick={() => navigate("/payment")}
            >
              Checkout
            </button>
          </div>
        ) : (
          <h1>Your Cart Is Empty!</h1>
        )}
          </div>
          <Button variant="primary" type="submit" onClick={handleSubmit}>
            Submit
          </Button>
          <Button onClick={() => navigate("/")}>Home</Button>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default Payment;
