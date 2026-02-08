"use client";

import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function HeroBento() {
    const [imageError, setImageError] = useState(false);

    return (
        <section className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Left Hero Tile - Text + AI CTA */}
                <div className="bento-card p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                        Discover Your Dosh
                        <br />
                        <span className="text-gradient-gold">Find Your Remedy</span>
                    </h2>

                    <p className="text-lg mb-8 max-w-lg" style={{ color: '#6B6B6B' }}>
                        AI-powered astrology remedies and authentic healing bracelets designed for protection, balance, and peace.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <button className="btn-primary flex items-center justify-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            Check My Dosh (AI)
                        </button>
                        <button className="btn-secondary flex items-center justify-center gap-2">
                            Shop Remedies
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Social Proof */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="w-10 h-10 rounded-full border-2"
                                    style={{
                                        background: 'linear-gradient(to bottom right, #D4A574, #4F9C8F)',
                                        borderColor: '#FFFFFF'
                                    }}
                                />
                            ))}
                        </div>
                        <div>
                            <p className="font-semibold">25 Million+ believers</p>
                            <p className="text-sm" style={{ color: '#6B6B6B' }}>trust spiritual remedies</p>
                        </div>
                    </div>
                </div>

                {/* Right Hero Tile - Premium Product Visual */}
                <div className="bento-card relative overflow-hidden flex items-center justify-center min-h-[400px] md:min-h-[500px]" style={{ background: 'linear-gradient(to bottom right, rgba(212, 165, 116, 0.1), rgba(79, 156, 143, 0.1), rgba(216, 180, 254, 0.2))' }}>
                    <div className="relative animate-float w-full h-full flex items-center justify-center">
                        {/* Aura Glow */}
                        <div className="absolute inset-0 blur-3xl rounded-full scale-150" style={{ background: 'linear-gradient(to right, rgba(212, 165, 116, 0.3), rgba(79, 156, 143, 0.3))' }} />

                        {/* Product Image or Placeholder */}
                        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
                            {!imageError ? (
                                <Image
                                    src="/images/hero/hero-bracelet.png"
                                    alt="Premium Gemstone Bracelet"
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                    onError={() => setImageError(true)}
                                />
                            ) : (
                                <span className="text-9xl">💎</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
