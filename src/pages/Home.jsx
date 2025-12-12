import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import CategoryCard from "../components/CategoryCard";
import { categories } from "../data/categories";


const Home = () => {
    return (
        <div className="min-h-screen bg-background text-textPrimary">
            <Navbar />
            <Hero />
            <section className="px-8 py-16">
                <h2 className="text-3xl font-semibold mb-10">Productos destacados</h2>

                <div className="grid gap-10 md:grid-cols-3">
                    {products.map(p => (
                        <ProductCard
                            key={p.id}
                            name={p.name}
                            description={p.description}
                            price={p.price}
                            image={p.image}
                        />
                    ))}
                </div>
            </section>
            {/* Categorías */}
            <section className="px-8 py-20">
                <h2 className="text-3xl font-semibold mb-10">Categorías</h2>

                <div className="grid gap-10 md:grid-cols-4">
                    {categories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            name={cat.name}
                            icon={cat.icon}
                        />
                    ))}
                </div>
            </section>


        </div>
    );
};

export default Home;
