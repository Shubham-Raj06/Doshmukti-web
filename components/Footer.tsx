"use client";

import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-card border-t border-border mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* About Dosh Mukti */}
                    <div>
                        <h3 className="font-playfair font-bold text-xl mb-4">DOSH MUKTI</h3>
                        <p className="text-secondary text-sm mb-4">
                            AI-powered astrology remedies for protection, balance, and peace.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center hover:bg-teal hover:text-white transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center hover:bg-teal hover:text-white transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center hover:bg-teal hover:text-white transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center hover:bg-teal hover:text-white transition-all">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Help Center */}
                    <div>
                        <h4 className="font-semibold mb-4">Help Center</h4>
                        <ul className="space-y-2 text-sm text-secondary">
                            <li><a href="#" className="hover:text-teal transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Shipping Info</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Returns</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Track Order</a></li>
                        </ul>
                    </div>

                    {/* Shop Categories */}
                    <div>
                        <h4 className="font-semibold mb-4">Shop Categories</h4>
                        <ul className="space-y-2 text-sm text-secondary">
                            <li><a href="#" className="hover:text-teal transition-colors">Bracelets</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Gemstones</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Rudraksha</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Yantras</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Remedy Kits</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-secondary">
                            <li><a href="#" className="hover:text-teal transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-teal transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border pt-8 text-center text-sm text-secondary">
                    <p>© 2026 Dosh Mukti. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
