"use client";

import { useState } from "react";
import { Menu, Search, ShoppingCart, User } from "lucide-react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header
            className="border-b"
            style={{
                position: 'fixed',
                top: '0',
                left: '0',
                right: '0',
                width: '100%',
                zIndex: '9999',
                backgroundColor: 'rgba(247, 246, 242, 0.95)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderBottom: '1px solid #E8E6DF',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
            }}
        >
            {/* Top Navigation */}
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Hamburger Menu */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ backgroundColor: isMenuOpen ? '#FFFFFF' : 'transparent' }}
                        aria-label="Menu"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    {/* Center: Logo */}
                    <h1 className="text-2xl font-bold tracking-wide" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                        DOSH MUKTI
                    </h1>

                    {/* Right: Cart & Profile */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 rounded-lg transition-colors relative" aria-label="Cart">
                            <ShoppingCart className="w-6 h-6" />
                            <span
                                className="absolute -top-1 -right-1 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                                style={{ backgroundColor: '#4F9C8F' }}
                            >
                                0
                            </span>
                        </button>
                        <button className="p-2 rounded-lg transition-colors" aria-label="Profile">
                            <User className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Navigation Links - Desktop */}
                <nav className="hidden md:flex items-center justify-center gap-8 mt-4 text-sm">
                    <a href="#ai-dosh-finder" className="font-medium transition-colors hover:opacity-80" style={{ color: '#141414' }}>
                        AI Dosh Finder
                    </a>
                    <a href="#shop" className="font-medium transition-colors hover:opacity-80" style={{ color: '#141414' }}>
                        Shop Remedies
                    </a>
                    <a href="#categories" className="font-medium transition-colors hover:opacity-80" style={{ color: '#141414' }}>
                        Categories
                    </a>
                    <a href="#about" className="font-medium transition-colors hover:opacity-80" style={{ color: '#141414' }}>
                        About
                    </a>
                    <a href="#blog" className="font-medium transition-colors hover:opacity-80" style={{ color: '#141414' }}>
                        Blog
                    </a>
                </nav>
            </div>

            {/* Search Bar */}
            <div className="container mx-auto px-4 pb-4">
                <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 w-5 h-5" style={{ transform: 'translateY(-50%)', color: '#6B6B6B' }} />
                        <input
                            type="text"
                            placeholder="Search bracelets, gemstones, dosh remedies…"
                            className="w-full pl-12 pr-4 py-3 rounded-full transition-all"
                            style={{
                                backgroundColor: '#FFFFFF',
                                border: '1px solid #E8E6DF',
                                outline: 'none'
                            }}
                        />
                    </div>
                    <select
                        className="px-6 py-3 rounded-full transition-all"
                        style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E8E6DF',
                            outline: 'none'
                        }}
                    >
                        <option>All Categories</option>
                        <option>Bracelets</option>
                        <option>Gemstones</option>
                        <option>Rudraksha</option>
                        <option>Yantras</option>
                        <option>Remedy Kits</option>
                    </select>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t" style={{ backgroundColor: '#FFFFFF', borderTop: '1px solid #E8E6DF' }}>
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                        <a href="#ai-dosh-finder" className="py-2 transition-colors hover:opacity-80">
                            AI Dosh Finder
                        </a>
                        <a href="#shop" className="py-2 transition-colors hover:opacity-80">
                            Shop Remedies
                        </a>
                        <a href="#categories" className="py-2 transition-colors hover:opacity-80">
                            Categories
                        </a>
                        <a href="#about" className="py-2 transition-colors hover:opacity-80">
                            About
                        </a>
                        <a href="#blog" className="py-2 transition-colors hover:opacity-80">
                            Blog
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
