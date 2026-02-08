"use client";

import { CheckCircle, ArrowRight } from "lucide-react";

export default function AIResultPreview() {
    return (
        <div className="bento-card p-8 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-teal" />
                </div>
                <div>
                    <h3 className="text-xl font-bold">Possible Dosh Detected</h3>
                    <p className="text-sm text-secondary">Based on your description</p>
                </div>
            </div>

            <div className="bg-background rounded-2xl p-6 mb-6">
                <h4 className="font-semibold mb-4">Suggested Remedies:</h4>
                <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                        <span>Shani Protection Bracelet with Blue Sapphire</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                        <span>Saturday Fasting & Shani Mantra Chanting</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                        <span>Shani Yantra for Home Protection</span>
                    </li>
                </ul>
            </div>

            <button className="btn-primary w-full flex items-center justify-center gap-2">
                View Recommended Kit
                <ArrowRight className="w-5 h-5" />
            </button>
        </div>
    );
}
