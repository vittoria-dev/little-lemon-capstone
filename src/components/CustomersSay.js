import Jessica from '../img/Jessica.jpg';
import Paul from '../img/Paul.png';
import Sonia from '../img/Sonia.avif';
import John from '../img/John.jpg';

function CustomersSay() {
    const testimonials = [
        { rating: "★★★★★", name: "Sonia L.", review: "Amazing food!", img: Sonia },
        { rating: "★★★★☆", name: "John R.", review: "Unique atmosphere", img: John },
        { rating: "★★★★★", name: "Jessica M.", review: "Best desserts!", img: Jessica },
        { rating: "★★★★★", name: "Paul T.", review: "Great service.", img: Paul }
    ];

    return (
        <section className="testimonials">
            <h2>Testimonials</h2>
            <div className="testimonials-grid">
                {testimonials.map((item, index) => (
                    <div key={index} className="testimonial-card">
                        <p className="rating">Rating: {item.rating}</p>
                        <div className="user-info">
                            <img src={item.img} alt={item.name} />
                            <h3>{item.name}</h3>
                        </div>
                        <p className="review-text">"{item.review}"</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default CustomersSay;