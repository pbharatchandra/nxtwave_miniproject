import Hero from "../../components/Hero";

import "./index.css";

import CategorySection from "../../components/CategorySection";

function Home() {
    const categories = [
        {
            id: 1,
            name: "Women",
            image: "https://shorturl.at/8waka",
        },
        {
            id: 2,
            name: "Men",
            image: "https://cahoot.in/cdn/shop/files/CAHSSRT12304_1.jpg?v=1784703610&width=800",
        },
        {
            id: 3,
            name: "Accessories",
            image: "https://shorturl.at/0r2bS",
        },
        {
            id: 4,
            name: "Shoes",
            image: "https://offlimits.co.in/cdn/shop/files/OCM-64305_1.jpg?format=webp&v=1720259294&width=500",
        },
    ];
    const heroData = {
        title: "Timeless Style. Modern Luxury.",
        description:
            "Discover refined pieces crafted with exceptional quality and designed for the modern wardrobe.",
        image: "./src/assets/heroimg2.jpg",
    };

    return (
        <main className="home">

            <Hero
                title={heroData.title}
                description={heroData.description}
                image={heroData.image}
            />


            <CategorySection
                categories={categories}
            />
        </main>
    );
}

export default Home;