import { Link } from 'react-router-dom';
import greekSalad from '../img/greek-salad.jpg';
import bruschetta from '../img/bruschetta.svg';
import lemonDessert from '../img/lemon-dessert.jpg';
import delivery from '../img/delivery.svg';

function Specials() {
    const dishes = [
        { name: "Greek Salad", price: "$12.99", description: "The famous greek salad of crispy lettuce...", img: greekSalad },
        { name: "Bruschetta", price: "$5.99", description: "Our Bruschetta is made from grilled bread...", img: bruschetta },
        { name: "Lemon Dessert", price: "$5.00", description: "This comes straight from grandma's recipe...", img: lemonDessert }
    ];

    return (
        <section className="specials">
            <div className="specials-head">
                <h1>This week's specials!</h1>
                <Link to="/menu"><button aria-label="On Click">Online Menu</button></Link>
            </div>
            <div className="specials-grid">
                {dishes.map((dish, index) => (
                    <div key={index} className="dish-card">
                        <img src={dish.img} alt={dish.name} />
                        <h3>{dish.name} <span>{dish.price}</span></h3>
                        <p>{dish.description}</p>
                        <Link to="/order" className="order-button">
                          <span>Order a delivery</span>
                          <img src={delivery} alt="Delivery icon" className="icon"/>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default Specials;

//<Link to="/order"><button aria-label="On Click">Order a delivery</button></Link><span>{delivery}</span>