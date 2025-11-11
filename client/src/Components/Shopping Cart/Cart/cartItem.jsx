import React, { useContext } from "react";
import { ShopContext } from "../Context/shopContext";
import Card from "react-bootstrap/Card";
import "./cartItem.css";

function CartItems(props, data) {
  const { id, productName, productDescription, price, productImage } =
    props.data;
  const { cartItems, addToCart, removeFromCart, updateItemsCount } =
    useContext(ShopContext);
  console.log(props);

  return (
      <>
         
    <div className="products">
      <Card
        className=".proCard"
        style={{
          width: "20rem",
          margin: "20px",
          border: "solid 4px pink",
          backgroundColor: "white",
        }}
      >
        <Card.Img
          variant="top"
          style={{
            width: "19.60rem",
            height: "19rem",
            borderBottom: "solid 4px pink",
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
                <b>{price}</b>
              </u>
            </p>
          </Card.Body>
          <div className="countHandler">
            <button  className="btn" onClick={() => removeFromCart(id)}>
              -
            </button>
            <input
                      className="in"
                      style={{width: "155px", textAlign: "center"}}
              value={cartItems[id]}
              onChange={(e) => updateItemsCount(Number(e.target.value), id)}
            />
            <button className="btn" onClick={() => addToCart(id)}>
              +
            </button>
          </div>
       
                  </Card>
                  </div>
              
    </>
  );
}
export default CartItems;
