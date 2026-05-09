import "./index.css";
import tastyIcon from "../../images/tasty.png";
import pinterestIcon from "../../images/pinterest.png";
import instaIcon from "../../images/instagram.png";
import twitterIcon from "../../images/twitter.png";
import facebookIcon from "../../images/facebook.png";

const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-section">
        <img src={tastyIcon} className="tasty-icon" alt="tasty" />
        <h1 className="footer-name">Tasty Kitchens</h1>
      </div>
      <p className="footer-para">The only thing we are serious about is food.<br/> Contact us on</p>
      <div>
        <img src={pinterestIcon} className="footer-icons" alt="icons" />
        <img src={instaIcon} className="footer-icons" alt="icons" />
        <img src={twitterIcon} className="footer-icons" alt="icons" />
        <img src={facebookIcon} className="footer-icons" alt="icons" />
      </div>
    </div>

  );
};

export default Footer;
