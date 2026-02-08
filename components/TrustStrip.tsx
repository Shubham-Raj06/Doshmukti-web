"use client";

import { Shield, Award, Zap, Truck, RotateCcw } from "lucide-react";

export default function TrustStrip() {
    const trustBadges = [
        { icon: Shield, label: "Certified Stones" },
        { icon: Award, label: "Pandit Verified" },
        { icon: Zap, label: "Aura Energized" },
        { icon: Truck, label: "Secure Delivery" },
        { icon: RotateCcw, label: "Return Support" },
    ];

    return (
        <section className="container mx-auto px-4 py-12">
            <div className="bento-card p-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {trustBadges.map((badge, index) => (
                        <div key={index} className="flex flex-col items-center text-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
                                <badge.icon className="w-6 h-6 text-teal" />
                            </div>
                            <p className="text-sm font-medium">{badge.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
