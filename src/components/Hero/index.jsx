import "./index.css";

const Hero = (props) => {
    const { title, description, image } = props
    return (
        <>
            <section className="hero">

                {/* left side*/}
                <div className="con1img">
                    <img src={image} alt="heroimage" />
                </div>

                {/* Right Side */}
                <div className="con2txt">
                    <p>NEW COLLECTION</p>
                    <h1>Timeless Style.</h1>
                    <h1>Modern Luxury.</h1>
                    <p>Refined pieces. Exceptional quality. </p>
                    <p>   Designed for a life of distinction.</p>
                    <div className="btn">
                        <button>Shop Now</button>
                        <p>Explore Collecton</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Hero;