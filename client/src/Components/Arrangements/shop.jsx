import Banner from "../Banner/banner";
import { ARRANGEMENTS } from "../../../products";
import Products from "./products";

function Shop() {
  return (
    <>
      <section className="body">
        <Banner />

        <br />
        <br />
        <h3 className="arrangements-title">What We Do </h3>
        
        <section className="arrangement-frame">
          We create custom designs using flowers and other momentos that would
          normally just collect dust or end up in your trash can.
          <br />
          Premade selections are priced as listed, custom design pricing may
          vary.
          <br />
          <br />
          Here are a few of our options!
          <br />
          <br />
          <hr />
          <br />
          <div className="shop">
            <div className="shopTitle"></div>
            <div className="products">
              {ARRANGEMENTS.map((product, i) => (
                <Products key={i} data={product} />
              ))}
            </div>
            <br />
          </div>
        </section>
      </section>
    </>
  );
}

export default Shop;
