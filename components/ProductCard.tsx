"use client";

import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
    name: string;
    price: number;
    rating: number;
    image?: string;
}

export default function ProductCard({ name, price, rating, image }: ProductCardProps) {
    const [imageError, setImageError] = useState(false);

    return (
        <div className="bento-card bento-card-hover overflow-hidden group cursor-pointer">
            {/* Product Image */}
            <div className="relative h-64 bg-gradient-to-br from-gold/10 to-teal/10 flex items-center justify-center overflow-hidden">
                {image && !imageError ? (
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <span className="text-7xl group-hover:scale-110 transition-transform duration-500">📿</span>
                )}
            </div>

            {/* Product Info */}
            <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{name}</h3>

                <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-gold text-gold" style={{ fill: '#D4A574', color: '#D4A574' }} />
                        <span className="text-sm font-medium">{rating}</span>
                    </div>
                    <span className="text-secondary text-sm" style={{ color: '#6B6B6B' }}>(250+ reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold">₹{price}</p>
                    <button className="p-3 rounded-full transition-all" style={{ backgroundColor: 'rgba(79, 156, 143, 0.1)', color: '#4F9C8F' }}>
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
