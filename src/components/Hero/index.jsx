import "./index.css";

const Hero = (props) => {
    const { title, description, image } = props
    return (
        <section className="hero">

            <div className="hero-content">

                <p className="hero-label">
                    NEW COLLECTION
                </p>

                <h1 className="hero-title">
                    {title}
                </h1>

                <p className="hero-description">
                    {description}
                </p>

                <button className="hero-button">
                    SHOP NOW
                </button>

            </div>

            <div className="hero-image">
                <img src={image} alt="LUXORA collection" />
            </div>

        </section>
    );
}

export default Hero;