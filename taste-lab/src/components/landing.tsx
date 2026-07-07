'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/header';
import Hero from '@/components/hero';
import Footer from '@/components/footer';

interface FieldNoteTab {
    title: string;
    label: string;
    text: string;
    tags: string[];
}

export default function Landing() {
    const [activeTab, setActiveTab] = useState<number>(0);
    const [activePartner, setActivePartner] = useState<string>('Basil');

    const partnerExplainer: Record<string, string> = {
        'Basil': 'Adds an aromatic, sweet-peppery herbal lift that cuts through tomato acidity.',
        'Lemon': 'Brightens dishes immediately, lending pure citric sharpness and elevating mid-tones.',
        'Cumin': 'Brings a warm, heavy, dry ground aroma that roots lighter summer ingredients.',
        'Tahini': 'Imparts a toasted nutty depth, richness, and slight sesame bitterness to emulsify sauce.',
        'Rose': 'Sparks a surprising, clean floral perfume that bridges the natural fruitiness of tomatoes.',
    };

    const fieldNotes: FieldNoteTab[] = [
        {
            title: "Taste profile",
            label: "Sensory character",
            text: "Umami, acidic, sweet, and intensely savory. Raw tomatoes carry a grassy, crisp morning sharpness; cooked, they deepen into rich, caramelized, sun-baked warmth with heavy natural glutamates.",
            tags: ["Umami", "Acidic", "Sweet", "Earthy"]
        },
        {
            title: "How to cook with it",
            label: "Heat and fat changes",
            text: "Slow-roast with skin side down to concentrate sugars. Salt early to draw out moisture and magnify the taste profile. Combine with quality olive oil to carry fat-soluble flavor compounds.",
            tags: ["Slow-roast", "Salting", "Emulsify with fat"]
        },
        {
            title: "What pairs with it",
            label: "Companion logic",
            text: "Loves high-fat partners like fresh mozzarella, avocado, or yogurt. Pairs beautifully with stone fruit (peach, cherry) for matching acidity, and works with shellfish by providing a cleansing red back-drop.",
            tags: ["Fatty dairy", "Stone fruit", "Seafood"]
        },
        {
            title: "Herbs & spices",
            label: "Seasoning bridges",
            text: "Pairs with Basil for clean lift, Cumin for earthy warmth, Oregano for wild spice-cabinet comfort, Coriander seed for citrusy pine notes, and Black Pepper for a bite of sharp woodiness.",
            tags: ["Herbaceous", "Woody spices", "Toasted seeds"]
        },
        {
            title: "Cuisines & directions",
            label: "Geography of taste",
            text: "Mediterranean (bright, raw olive oil, capers, garlic), Southern Italian (cooked down, thick sauces, red wine), Levantine (charred over open flame, paired with sesame tahini and lemon juice).",
            tags: ["Mediterranean", "Levantine", "Italian"]
        },
        {
            title: "Substitutes & seasonality",
            label: "Availability notes",
            text: "When seasonality fails, opt for high-quality canned whole San Marzano plum tomatoes rather than raw winter varieties. Substitutes for tomato range from Tamarind (sour-sweet) to Red Bell Peppers (sweet/roast).",
            tags: ["Winter alternatives", "Acidic fruits", "Bell peppers"]
        }
    ];

    const ingredients = [
        { name: "Tomato", img: "/tomato.png", type: "Vegetable", desc: "Bright · juicy · savory · acidic" },
        { name: "Aubergine", img: "/aubergine.png", type: "Vegetable", desc: "Silky · earthy · smoky · mellow" },
        { name: "Basil", img: "/basil.png", type: "Herb", desc: "Peppery · floral · green · sweet" },
        { name: "Cumin", img: "/cumin.png", type: "Spice", desc: "Warm · nutty · earthy · smoky" },
        { name: "Lemon", img: "/lemon.png", type: "Acid", desc: "Zesty · sharp · floral · clean" },
        { name: "Tahini", img: "/tahini.png", type: "Seed paste", desc: "Creamy · bitter · nutty · mineral" }
    ];

    const categories = [
        { id: "01", name: "Vegetables" },
        { id: "02", name: "Fruits" },
        { id: "03", name: "Herbs" },
        { id: "04", name: "Spices" },
        { id: "05", name: "Acids" },
        { id: "06", name: "Dairy" },
        { id: "07", name: "Grains" },
        { id: "08", name: "Umami ingredients" },
        { id: "09", name: "Oils & fats" }
    ];

    const graphNodes = [
        { name: 'Basil', kind: 'herb', cls: 'g-n1' },
        { name: 'Lemon', kind: 'acid', cls: 'g-n2' },
        { name: 'Cumin', kind: 'warmth', cls: 'g-n3' },
        { name: 'Tahini', kind: 'depth', cls: 'g-n4' },
        { name: 'Rose', kind: 'floral', cls: 'g-n5' },
    ];

    return (
        <div className="page">
            <Header />

            <main>
                {/* Hero Section */}
                <Hero />

                {/* ── Curated Ingredient Index ── */}
                <div className="section">
                    <span className="section-label">A curated ingredient index</span>
                    <h2 className="section-title">Begin with taste, not instructions.</h2>
                    <p className="section-desc">Each card becomes a doorway into flavor: how it tastes, what it loves, and where it wants to go.</p>

                    <div className="ing-grid">
                        {ingredients.map((ing, idx) => (
                            <div
                                key={idx}
                                className="ing-card"
                                onClick={() => {
                                    if (['Basil', 'Lemon', 'Cumin', 'Tahini', 'Rose'].includes(ing.name)) {
                                        setActivePartner(ing.name);
                                        document.getElementById('relations-section')?.scrollIntoView({ behavior: 'smooth' });
                                    }
                                }}
                            >
                                <div className="ing-top">
                                    <div className="ing-img-wrap">
                                        <img src={ing.img} alt={ing.name} className="ing-img" />
                                    </div>
                                    <span className="ing-badge">{ing.type}</span>
                                </div>
                                <div>
                                    <h3 className="ing-name">{ing.name}</h3>
                                    <p className="ing-desc">{ing.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Flavor Relationships ── */}
                <div className="section flavor-section" id="relations-section">
                    <span className="section-label">Flavor relationships</span>
                    <h2 className="section-title">See what an ingredient wants to become.</h2>
                    <p className="section-desc">Taste Lab maps classic and unexpected companions so you can move from flavor memory to dish direction — basil for lift, cumin for warmth, tahini for depth, lemon for clarity.</p>

                    <div className="flavor-inner">
                        {/* Left: pairing lists */}
                        <div>
                            <div className="pair-boxes">
                                <div className="pair-box">
                                    <h4 className="pair-box-title">Classic</h4>
                                    <div className="pair-list">
                                        <div className="pair-item" onClick={() => setActivePartner('Basil')} style={{ cursor: 'pointer' }}>Tomato + basil</div>
                                        <div className="pair-item" onClick={() => setActivePartner('Lemon')} style={{ cursor: 'pointer' }}>Lemon + olive oil</div>
                                        <div className="pair-item" onClick={() => setActivePartner('Cumin')} style={{ cursor: 'pointer' }}>Cumin + yogurt</div>
                                    </div>
                                </div>
                                <div className="pair-box">
                                    <h4 className="pair-box-title">Unexpected</h4>
                                    <div className="pair-list">
                                        <div className="pair-item" onClick={() => setActivePartner('Rose')} style={{ cursor: 'pointer' }}>Tomato + rose</div>
                                        <div className="pair-item" onClick={() => setActivePartner('Tahini')} style={{ cursor: 'pointer' }}>Aubergine + date</div>
                                        <div className="pair-item" onClick={() => setActivePartner('Tahini')} style={{ cursor: 'pointer' }}>Tahini + pear</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: interactive graph */}
                        <div className="graph-wrap">
                            <div className="graph-area">
                                <div className="g-center">
                                    <span>Anchor</span>
                                    <strong style={{ display: 'block', fontSize: '1.1rem' }}>Tomato</strong>
                                </div>
                                {graphNodes.map((node) => (
                                    <div
                                        key={node.name}
                                        className={`g-node ${node.cls} ${activePartner === node.name ? 'active' : ''}`}
                                        onClick={() => setActivePartner(node.name)}
                                    >
                                        <span className="g-node-name">{node.name}</span>
                                        <span className="g-node-kind">{node.kind}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="graph-explainer">
                                <strong>Tomato + {activePartner}</strong>
                                <p>{partnerExplainer[activePartner] || 'Select an ingredient to view pairing characteristics.'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Field Notes ── */}
                <div className="section">
                    <span className="section-label">A living culinary encyclopedia</span>
                    <h2 className="section-title">Every ingredient page reads like a field note.</h2>
                    <p className="section-desc">Explore the sensory profile of an ingredient, then learn how heat, fat, acid, herbs, spices, and seasonality change what it can become.</p>

                    <div className="notes-wrap">
                        <div className="notes-sidebar">
                            <span className="notes-sidebar-title">Tomato Field Note</span>
                            {fieldNotes.map((tab, idx) => (
                                <button
                                    key={idx}
                                    className={`note-tab ${activeTab === idx ? 'active' : ''}`}
                                    onClick={() => setActiveTab(idx)}
                                >
                                    <span className="note-num">0{idx + 1}</span>
                                    <span className="note-label">{tab.title}</span>
                                </button>
                            ))}
                        </div>

                        <div className="notes-panel">
                            <span className="section-label">{fieldNotes[activeTab].label}</span>
                            <h3 className="notes-panel-title">{fieldNotes[activeTab].title}</h3>
                            <p className="notes-panel-text">{fieldNotes[activeTab].text}</p>
                            <div className="notes-tags">
                                {fieldNotes[activeTab].tags.map((tag, tIdx) => (
                                    <span key={tIdx} className="notes-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Direction Cards ── */}
                <div className="section">
                    <span className="section-label">No recipes, only direction</span>
                    <h2 className="section-title">Turn what you have into a point of view.</h2>

                    <div className="direction-grid">
                        <div className="dir-card">
                            <div>
                                <h3 className="dir-combo">Tomato + basil + lemon + olive oil</h3>
                                <span className="dir-arrow">→</span>
                                <p className="dir-becomes">becomes</p>
                                <p className="dir-result">a fresh Mediterranean direction — raw, bright, salted, and finished with torn herbs.</p>
                            </div>
                            <span className="dir-badge">Mediterranean Profile</span>
                        </div>

                        <div className="dir-card">
                            <div>
                                <h3 className="dir-combo">Aubergine + tahini + cumin + yogurt</h3>
                                <span className="dir-arrow">→</span>
                                <p className="dir-becomes">becomes</p>
                                <p className="dir-result">a warm Middle Eastern direction — smoky, creamy, spiced, cooled by cultured tang.</p>
                            </div>
                            <span className="dir-badge">Levantine Profile</span>
                        </div>
                    </div>
                </div>

                {/* ── Pantry Browse ── */}
                <div className="section" id="pantry">
                    <span className="section-label">Browse the pantry by character</span>
                    <h2 className="section-title">A calmer way into the world of flavor.</h2>

                    <div className="pantry-list">
                        {categories.map((cat) => (
                            <Link href={`/ingredients?category=${cat.name}`} key={cat.id} className="pantry-row">
                                <span className="pantry-num">{cat.id}</span>
                                <span className="pantry-name">{cat.name}</span>
                                <span className="pantry-arrow">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}