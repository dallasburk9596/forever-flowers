import React, { useContext } from "react";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

import { ShopContext } from "../Shopping Cart/Context/shopContext";
import "./products.css";
function Products(props) {
  const { id, productName, productDescription, price, productImage } =
    props.data;
  const { addToCart, cartItems } = useContext(ShopContext);
  const cartItemAmount = cartItems[id];
  const navigate = useNavigate();
  console.log(props);
  return (
    <>
     
        <Card
          className=".prodCard"
          style={{
            width: "15rem",
            margin: "20px",
            border: "solid 4px black",
            backgroundColor: "white",
          }}
        >
          <Card.Img
            variant="top"
            style={{
              width: "14.60rem",
              height: "15rem",
              borderBottom: "solid 4px black",
            }}
            src={productImage}
          />
          <Card.Body>
            <Card.Title>
              {" "}
              <u>
                <b>{productName}</b>
              </u>
            </Card.Title>
            <p className="prodInfo">
              {productDescription}
              <br />
              <br />$
              <u>
              <b style={{ fontSize: "30px"}}>{price}</b>
              </u>
            </p>
          </Card.Body>
          <button
            style={{
              borderTop: "solid 1mm black",
            borderBottom: "solid 1mm black",
            fontSize: "25px"
            }}
            className="addToCartButton"
            onClick={() => addToCart(id)}
          >
            Add To Cart
            {cartItemAmount > 0 && <>({cartItemAmount})</>}
          </button>

          <button style={{fontSize: "25px"}} onClick={() => navigate("/upload")}>Custom Order</button>
        </Card>
    
    </>
  );
}
export default Products;
