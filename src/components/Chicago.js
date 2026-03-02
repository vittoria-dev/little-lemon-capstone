import brothers from '../img/Mario-Adrian.jpg';
import brothers2 from '../img/Mario-Adrian2.jpg';

function Chicago() {
    return (
        <div id="about">
        <section className="chicago-section">
            <div className="chicago-content">
                <h1>Little Lemon</h1>
                <h2>Chicago</h2>
                <p>
                    Based in Chicago, Illinois, Little Lemon is a family-owned Mediterranean restaurant,
                    focused on traditional recipes served with a modern twist.
                    The restaurant was founded by Mario and Adrian, two friends who wanted to bring
                    the flavors of their homeland to the heart of the city.
                </p>
            </div>
            <div className="chicago-images">
                <img src={brothers} alt="Mario e Adrian in cucina" className="img-front" />
                <img src={brothers2} alt="Lavorazione piatti" className="img-back" />
            </div>
        </section>
        </div>
    );
}
export default Chicago;