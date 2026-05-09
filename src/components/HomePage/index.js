import "./index.css";
import homeIcon from "../../images/home.png";
import lowestIcon from "../../images/lowest.png";
import donaldsIcon from "../../images/donalds.png";

const Home = () => {

  return (
    <div className="main-content">
      <img src={homeIcon} className="home-icon" alt="home" />
      
      <div className="mid-content">
        <div className="main-body">
          <h1 className="home-head">Popular Restuarants </h1>
          <p className="home-para">Select Your favourite restuarant special dish make your day happy...</p>
        </div>
        <div className="sortby-content">
          <p className="select">Sort by Lowest</p>
          <img src={lowestIcon} className="lowest-icon" alt="lowest" />

        </div>

      </div>
      <hr className="line" />

      <div className="mainbody-section">
        <div className="fast-food">
          <img src={donaldsIcon} className="food-icons" alt="donalds" />
          <div className="food-information">
            <h3 className="food-head">McDonald's</h3>
            <p className="food-para">Fast Food</p>
            <div>
              <p className="food-para1">
                4.4 <span className="rating">(222 ratings)</span>
              </p>
            </div>
          </div>
        </div>
        
      </div>




    </div>
  );
};

export default Home;
