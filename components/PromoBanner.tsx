"use client";

import { ArrowRight } from "lucide-react";

export default function PromoBanner() {
    return (
        <section className="container mx-auto px-4 py-12">
            <div className="bento-card relative overflow-hidden bg-gradient-to-r from-gold/20 via-amber-100/30 to-teal/20 p-12 md:p-16">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Get 50% Off on Remedy Kits
                    </h2>
                    <p className="text-lg text-secondary mb-8">
                        For first-time AI recommendations
                    </p>
                    <button className="btn-primary flex items-center gap-2">
                        Shop Personalized Kit
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Floating Bracelet Models */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex gap-4">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gold to-amber-500 flex items-center justify-center text-5xl animate-float shadow-2xl">
                        📿
                    </div>
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal to-emerald-500 flex items-center justify-center text-4xl animate-float shadow-xl" style={{ animationDelay: "1s" }}>
                        💎
                    </div>
                </div>
            </div>
        </section>
    );
}
