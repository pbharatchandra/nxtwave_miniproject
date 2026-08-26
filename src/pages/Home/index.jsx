import Hero from "../../components/Hero";

import "./index.css";

function Home() {

    const heroData = {
        title: "Timeless Style. Modern Luxury.",
        description:
            "Discover refined pieces crafted with exceptional quality and designed for the modern wardrobe.",
        image: "./src/assets/heroimg.jpg",
    };

    return (
        <main className="home">

            <Hero
                title={heroData.title}
                description={heroData.description}
                image={heroData.image}
            />

        </main>
    );
}

export default Home;