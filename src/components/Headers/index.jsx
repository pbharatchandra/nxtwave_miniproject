import "./index.css";
import userIcon from "C:/Users/pbhar/nxtwave/nxtwave_miniproject/src/assets/user.png"
import accountIcon from "C:/Users/pbhar/nxtwave/nxtwave_miniproject/src/assets/shopping-cart.png"
function Header() {
    return (
        <>
            <header className="main">
                <div className="text"><p>*Free Delivery On ₹999 & Above</p></div>
                <div className="logo">
                    <h1>LUXORA</h1>
                    <p>Build On Trust</p>
                </div>
                <div className="buttonsection">
                    <input type="search" placeholder="Search The Products"></input>
                    <button className="userimg" ><img src={userIcon} alt="userIcon" /></button>
                    <button className="userimg"><img src={accountIcon} alt="accounticon" /></button>

                </div>
            </header>
            <hr className="hrline" />
            <nav className="navigation">
                <a href="#">New In</a>
                <a href="#">Women</a>
                <a href="#">Men</a>
                <a href="#">Accessories</a>
                <a href="#">Shoes</a>
                <a href="#">Collections</a>
                <a href="#">Sale</a>
            </nav>
            <hr className="hrline" />
        </>
    );
}

export default Header;
