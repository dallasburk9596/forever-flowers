import { Link } from "react-router-dom";
import Modal from 'react-bootstrap/Modal';
import "./confirmation.css"
import { useState } from 'react';

import Button from 'react-bootstrap/Button';

function Confirmation() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
{/* 
// all on clicks on go in jut the model form place thingy magiger.
      <Button variant="primary" onClick={handleShow}>
        Continue to checkout
      </Button> */}

      <Modal 
      show={show} 
      onHide={handleClose}
      // onSubmit={editingUserId ? handleUpdate : handleSubmit}
      >
        <Modal.Header closeButton>
          <Modal.Title>Please Confirm The informartion entered is Correct</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Checkout onSuccess={handleShow} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
          {/* {editingUserId ? "Edit" : "Update"} */}
          </Button>
          <Button variant="primary" onClick={handleClose} onSubmit={handleSubmit}>
          {/* {editingUserId ? "Save and Continue" : "Confirm"} */}
          </Button>
          {resMessage && <p>{resMessage}</p>}
        </Modal.Footer>
      </Modal>



      <Link to="/thankYou"><button className="Btn1">click</button></Link>
    </>
  )
}

export default Confirmation