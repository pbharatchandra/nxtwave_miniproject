import "./index.css";

const CategorySection = ({ categories }) => {
    return (
        <section className="category-section">

            <div className="category-header">
                <p className="category-label">
                    EXPLORE
                </p>

                <h2>
                    Shop By Category
                </h2>

                <p className="category-description">
                    Discover timeless pieces designed for every occasion.
                </p>
            </div>

            <div className="category-grid">

                {categories.map((category) => (
                    <div
                        className="category-card"
                        key={category.id}
                    >
                        <img
                            src={category.image}
                            alt={category.name}
                        />

                        <div className="category-overlay">

                            <h3>
                                {category.name}
                            </h3>

                            <button>
                                Shop Now
                            </button>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    );
}

export default CategorySection