"use client";

export default function CategoryCards() {
    const categories = [
        {
            name: "Shani Dosh Protection",
            count: 18,
            gradient: "from-purple-500/20 to-indigo-500/20",
            emoji: "🪐",
        },
        {
            name: "Mangal Shanti Remedies",
            count: 24,
            gradient: "from-red-500/20 to-orange-500/20",
            emoji: "🔴",
        },
        {
            name: "Nazar & Negative Energy Removal",
            count: 32,
            gradient: "from-blue-500/20 to-cyan-500/20",
            emoji: "🧿",
        },
    ];

    return (
        <section id="categories" className="container mx-auto px-4 py-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                Our Remedy Categories
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
                {categories.map((category, index) => (
                    <div
                        key={index}
                        className={`bento-card bento-card-hover relative overflow-hidden h-80 cursor-pointer group`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} />

                        {/* Large emoji background */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl opacity-10 group-hover:scale-110 transition-transform duration-500">
                            {category.emoji}
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col justify-end p-8">
                            <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                            <p className="text-secondary">{category.count} remedies</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
