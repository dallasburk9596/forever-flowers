import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddOns from "./Components/AddOns/addOns";
import Arrangements from "./Components/Arrangements/products";
import CheckOut from "./Components/CheckOut/checkout";
import Confirmation from "./Components/Confirmation/confirmation";
import ContactUs from "./Components/ContactUs/contactus";
import Home from "./Components/Home/home";
import HowTo from "./Components/HowTo/howTo";
import NavBar from "./Components/NavBar/navBar";
import ThankYou from "./Components/ThankYou/thankYou";
import Upload from "./Components/Upload/upload";
import Cart from "./Components/Shopping Cart/Cart/cart"
import "./App.css";
import ShopContextProvider from "./Components/Shopping Cart/Context/shopContext";
import { ARRANGEMENTS } from "../products";
import Shop from "./Components/Arrangements/shop";


function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <ShopContextProvider>
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/arrangements" element={<Shop props={ARRANGEMENTS } />} />
        <Route path="/addOns" element={<AddOns />} />
        <Route path="/howTo" element={<HowTo />} />
        <Route path="/contactUs" element={<ContactUs />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/thankYou" element={<ThankYou />} />
        <Route path="/upload" element={<Upload />} />
      
        <Route path="/cart" element={<Cart />} />
        </Routes>
        </ShopContextProvider>
      {/* <Footer /> */}
  
   
  
    </BrowserRouter>
  );
}

export default App;
