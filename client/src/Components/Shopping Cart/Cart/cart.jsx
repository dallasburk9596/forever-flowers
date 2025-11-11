import React, { useContext } from "react";
import { ARRANGEMENTS } from "../../../../products";
import { ShopContext } from "../Context/shopContext";
import CartItems from "./cartItem";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import "./cart.css";

function Cart() {
  const { cartItems, getTotalCartAmount } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();
  const navigate = useNavigate();
  console.log(totalAmount);

  return (
    <>
      <div className="cartItem">
        <div>
          <h1 className="cartTitle">Your Cart Items</h1>
        </div>
        <div className="cartItems">
          {ARRANGEMENTS.map((product) => {
            if (cartItems[product.id] !== 0) {
              console.log(product);
              return <CartItems key={product.id} data={product} />;
            }
          })}
        </div>
        {totalAmount > 0 ? (
          <div className="checkout">
            <p style={{ fontSize: " 50px", color: "white", textShadow: "2px 2px 4px rgb(0, 0, 0)" }} className="subTotal">
              {" "}
              <u>Subtotal</u>
              <br />${totalAmount}
                      </p>
                      <section className="buttonSec">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/arrangements")}
            >
              Our Arrangements
            </Button>
                    
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/checkout")}
            >
              Head to Checkout
                          </Button>
                          </section>
          </div>
        ) : (
          <>
            {" "}
            <h1 style={{ color: "black", fontSize: "50px" }}>
              Nothing in your cart!
            </h1>
            <br />
            
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/arrangements")}
            >
              Return to Our Arrangements
            </Button>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;
