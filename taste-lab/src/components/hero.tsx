'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    const [q, setQ] = useState('');

    return (
        <section className="hero">
            {/* ── Left: copy ── */}
            <div className="hero-left">
                <p className="hero-eyebrow">Ingredient intelligence for intuitive cooks</p>

                <h1 className="hero-title">
                    Learn to cook through ingredients, flavor, and intuition.
                </h1>

                <p className="hero-desc">
                    A quiet culinary companion for understanding taste, pairings, herbs, spices, and the logic behind beautiful dishes — without following recipes.
                </p>

                <div className="search-bar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search tomato, cumin, tahini, lemon…"
                        value={q}
                        onChange={e => setQ(e.target.value)}
                    />
                </div>

                <div className="hero-btns">
                    <Link href="/ingredients" className="btn-dark">Explore ingredients</Link>
                    <Link href="/pairings" className="btn-outline">Discover flavor pairings</Link>
                </div>
            </div>

            {/* ── Right: exact Framer photo ── */}
            <div className="hero-right">
                <Image
                    src="/hero-food.jpg"
                    alt="Culinary still life — tomato, mushroom, fish, brick, borage"
                    fill
                    priority
                    style={{ objectFit: 'cover', objectPosition: 'center bottom', borderRadius: '16px' }}
                />
                <div className="hero-caption">
                    <span className="caption-name">Tomato · basil · warm stone</span>
                    <span className="caption-tag">Taste Notes 01</span>
                </div>
            </div>
        </section>
    );
}