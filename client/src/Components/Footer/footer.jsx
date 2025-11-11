import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaGitlab } from "react-icons/fa";
import { FaSnapchat } from "react-icons/fa";

import './footer.css';

function Footer(){
  return(
      <>
        <div className="footer bg-secondary text-black text-center">
        <p> Forever Flowers
          <br />
          © 2024-2025
          <br/>
          <FaGitlab /><FaFacebook /><FaXTwitter /><FaSnapchat />
      </p>
      

    </div>
      </>
  )
}
export default Footer;