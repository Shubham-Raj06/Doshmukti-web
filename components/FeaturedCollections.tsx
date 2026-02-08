"use client";

import { ArrowRight } from "lucide-react";

export default function FeaturedCollections() {
    const collections = [
        {
            name: "Career Growth Remedies",
            gradient: "from-blue-500/20 to-indigo-500/20",
            emoji: "💼",
        },
        {
            name: "Marriage Delay Solutions",
            gradient: "from-pink-500/20 to-rose-500/20",
            emoji: "💑",
        },
        {
            name: "Health Protection Bracelets",
            gradient: "from-green-500/20 to-emerald-500/20",
            emoji: "🏥",
        },
        {
            name: "Rahu-Ketu Balance Kits",
            gradient: "from-purple-500/20 to-violet-500/20",
            emoji: "☯️",
        },
        {
            name: "Wealth & Prosperity Stones",
            gradient: "from-yellow-500/20 to-amber-500/20",
            emoji: "💰",
        },
    ];

    return (
        <section className="container mx-auto px-4 py-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                Our Featured Remedies
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {collections.map((collection, index) => (
                    <div
                        key={index}
                        className={`bento-card bento-card-hover relative overflow-hidden h-64 cursor-pointer group ${index === 4 ? "lg:col-span-3 lg:h-48" : ""
                            }`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient}`} />

                        {/* Large emoji background */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-10 group-hover:scale-110 transition-transform duration-500">
                            {collection.emoji}
                        </div>

                        {/* Content */}
                        <div className="absolute inset-0 flex items-end justify-between p-8">
                            <h3 className="text-2xl font-bold">{collection.name}</h3>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-teal group-hover:text-white transition-all">
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
