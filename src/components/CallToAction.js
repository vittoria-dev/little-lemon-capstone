import { Link } from 'react-router-dom';
import bruschette from '../img/restauranfood.jpg'

function CallToAction() {
    return (
        <header className="hero-section">
            <div className="hero-content">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
                <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                <Link to="/booking"><button aria-label="On Click">Reserve a Table</button></Link>
            </div>
            <div className="hero-image">
                <img src={bruschette} alt="Vassoio di bruschette" />
            </div>
        </header>
    );
}
export default CallToAction;