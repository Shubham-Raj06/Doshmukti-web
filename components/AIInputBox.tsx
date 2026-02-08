"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";

export default function AIInputBox() {
    const [input, setInput] = useState("");

    return (
        <section id="ai-dosh-finder" className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    AI-Powered Dosh Analysis
                </h2>
                <p className="text-lg text-secondary mb-12">
                    Describe your concerns and get instant personalized remedy recommendations
                </p>

                <div className="bento-card p-8">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Describe your problem… career delay, stress, marriage issues…"
                            className="glass-input flex-1 w-full"
                        />
                        <button className="btn-primary flex items-center gap-2 whitespace-nowrap">
                            <Sparkles className="w-5 h-5" />
                            Analyze Now
                        </button>
                    </div>

                    {/* Example prompts */}
                    <div className="mt-6 flex flex-wrap gap-2 justify-center">
                        <button className="px-4 py-2 bg-teal/10 text-teal rounded-full text-sm hover:bg-teal/20 transition-colors">
                            Career obstacles
                        </button>
                        <button className="px-4 py-2 bg-teal/10 text-teal rounded-full text-sm hover:bg-teal/20 transition-colors">
                            Marriage delays
                        </button>
                        <button className="px-4 py-2 bg-teal/10 text-teal rounded-full text-sm hover:bg-teal/20 transition-colors">
                            Health issues
                        </button>
                        <button className="px-4 py-2 bg-teal/10 text-teal rounded-full text-sm hover:bg-teal/20 transition-colors">
                            Financial stress
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
