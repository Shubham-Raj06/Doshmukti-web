"use client";

import ProductCard from "./ProductCard";

export default function ProductGrid() {
    const products = [
        {
            name: "Shani Protection Bracelet",
            price: 899,
            rating: 4.9,
            image: "/images/products/shani-protection-bracelet.jpg"
        },
        {
            name: "Mangal Dosh Remedy Kit",
            price: 1299,
            rating: 4.8,
            image: "/images/products/mangal-dosh-kit.jpg"
        },
        {
            name: "Nazar Suraksha Bracelet",
            price: 799,
            rating: 4.9,
            image: "/images/products/nazar-bracelet.jpg"
        },
        {
            name: "Rudraksha Mala Premium",
            price: 1599,
            rating: 5.0,
            image: "/images/products/rudraksha-mala.jpg"
        },
        {
            name: "Career Growth Yantra Set",
            price: 999,
            rating: 4.7,
            image: "/images/products/career-yantra.jpg"
        },
        {
            name: "Health Protection Bracelet",
            price: 849,
            rating: 4.8,
            image: "/images/products/health-bracelet.jpg"
        },
    ];

    return (
        <section id="shop" className="container mx-auto px-4 py-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                Our Remedies
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                    <ProductCard key={index} {...product} />
                ))}
            </div>

            <div className="text-center mt-12">
                <button className="btn-primary">View All Products</button>
            </div>
        </section>
    );
}
