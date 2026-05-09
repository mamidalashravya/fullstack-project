import "./index.css";
import cookingIcon from "../../images/cooking 1.png";

const FoodCartPage = () => {
    return (
        <div className="empty-cart">
            <img src={cookingIcon} className="cooking-icon" alt="cooking" />
            <div className="content">
            <h1 className="cart-head">No Order Yet!</h1>
            <p className="cart-para">Your cart is empty.Add something from the menu.</p>
            <div>
                <button className="cart-btn">Order Now</button>
            </div>
            </div>
        </div>

    )
}

export default FoodCartPage;
