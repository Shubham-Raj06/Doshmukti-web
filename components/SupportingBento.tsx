"use client";

import { ArrowRight } from "lucide-react";

export default function SupportingBento() {
    return (
        <section className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-3 gap-6">
                {/* Tile 1: Energized Gemstones */}
                <div className="bento-card bento-card-hover relative overflow-hidden h-64 group cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-100" />
                    <div className="absolute inset-0 flex items-end p-6">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-1">Energized Gemstones</h3>
                            <p className="text-secondary text-sm">Authentic & certified</p>
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-20 group-hover:scale-110 transition-transform">
                        💎
                    </div>
                </div>

                {/* Tile 2: Complete Dosh Kits */}
                <div className="bento-card bento-card-hover relative overflow-hidden h-64 group cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-emerald-100" />
                    <div className="absolute inset-0 flex items-end p-6">
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-1">Complete Dosh Kits</h3>
                            <p className="text-secondary text-sm">All-in-one remedies</p>
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-20 group-hover:scale-110 transition-transform">
                        📦
                    </div>
                </div>

                {/* Tile 3: AI Feature Highlight */}
                <div className="bento-card bento-card-hover bg-gradient-to-br from-teal to-teal/80 text-white h-64 flex flex-col justify-center p-8 cursor-pointer group">
                    <h3 className="text-3xl font-bold mb-3">Instant AI Dosh Analysis</h3>
                    <p className="text-white/90 mb-6">Get personalized remedies in seconds</p>
                    <button className="flex items-center gap-2 text-white font-medium group-hover:gap-4 transition-all">
                        Explore Now
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
