'use client';

import { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

interface IngredientItem {
    name: string;
    img: string;
    category: string;
    taste: string;
    pairs: string;
    cook: string;
}

const INGREDIENTS_DATA: IngredientItem[] = [
    // Vegetables
    { name: "Tomato", img: "/tomato.png", category: "Vegetables", taste: "Bright · juicy · savory · acidic", pairs: "Pairs with basil, olive oil, anchovy, lemon, oregano.", cook: "Slow-roast with olive oil or eat fresh with salt" },
    { name: "Aubergine", img: "/aubergine.png", category: "Vegetables", taste: "Silky · earthy · smoky · mellow", pairs: "Pairs with tahini, cumin, tomato, mint, yogurt.", cook: "Char over open flame or roast until completely soft" },
    { name: "Fennel", img: "/img-4.jpg", category: "Vegetables", taste: "Anise · sweet · crisp", pairs: "Pairs with lemon, orange, fish, olive oil.", cook: "Shave raw into thin salads or braise with butter" },
    { name: "Garlic", img: "/img-2.jpg", category: "Vegetables", taste: "Pungent · sweet · hot", pairs: "Pairs with almost everything; olive oil, rosemary.", cook: "Confit in oil slowly or sauté gently" },
    { name: "Zucchini", img: "/img-3.jpg", category: "Vegetables", taste: "Mild · sweet · grassy", pairs: "Pairs with mint, lemon, parmesan, basil.", cook: "Grill/sauté quickly or shave raw" },
    { name: "Mushroom", img: "/img-4.jpg", category: "Vegetables", taste: "Earthy · woody umami · savory", pairs: "Pairs with garlic, farro, olive oil, rosemary, thyme.", cook: "Sauté in fat over high heat until browned or dry roast" },
    // Fruits
    { name: "Peach", img: "/img-5.jpg", category: "Fruits", taste: "Sweet · floral · acidic", pairs: "Pairs with basil, prosciutto, burrata, tomato.", cook: "Grill over high heat or slice raw" },
    { name: "Date", img: "/img-3.jpg", category: "Fruits", taste: "Sticky sweet · caramel", pairs: "Pairs with aubergine, feta, almonds, bacon.", cook: "Stuff with cheese or blend into sauces" },
    { name: "Orange", img: "/lemon.png", category: "Fruits", taste: "Citrus · sweet · tangy", pairs: "Pairs with fennel, olive oil, mint, rosemary.", cook: "Shave zesty raw or reduce juice into glazes" },
    { name: "Avocado", img: "/img-4.jpg", category: "Fruits", taste: "Rich · creamy · nutty · smooth", pairs: "Pairs with tomato, lemon, chili, coriander.", cook: "Serve fresh sliced or mashed raw; do not cook" },
    // Herbs
    { name: "Basil", img: "/basil.png", category: "Herbs", taste: "Peppery · floral · green · sweet", pairs: "Best added late, paired with tomato, peach, lemon, garlic, and soft dairy.", cook: "Tear fresh at the last minute; do not cook" },
    { name: "Mint", img: "/img-4.jpg", category: "Herbs", taste: "Cooling · sweet · crisp", pairs: "Pairs with aubergine, lamb, yogurt, orange.", cook: "Muddle raw or fold into fresh dressings" },
    { name: "Rosemary", img: "/basil.png", category: "Herbs", taste: "Pine · woodsy · resinous", pairs: "Pairs with potatoes, garlic, lemon, lamb.", cook: "Sauté in hot oil or roast with root vegetables" },
    // Spices
    { name: "Cumin", img: "/cumin.png", category: "Spices", taste: "Warm · nutty · earthy · smoky", pairs: "Use when a dish needs depth, warmth, and a dry roasted base note.", cook: "Toast seeds in broad fat before grinding" },
    { name: "Cardamom", img: "/cumin.png", category: "Spices", taste: "Citrusy · herbal · sweet", pairs: "Pairs with coffee, pear, yogurt, pork.", cook: "Simmer pods in liquids or grind into bakes" },
    { name: "Ginger", img: "/img-2.jpg", category: "Spices", taste: "Pungency · sharp heat · sweet woody aroma", pairs: "Pairs with lemon, tamarind, yogurt, garlic.", cook: "Grate thin into dressings or simmer in vinegar" },
    { name: "Chili", img: "/sambal.png", category: "Spices", taste: "Sharp heat · fruity · smoky", pairs: "Pairs with tomato, lemon, avocado, ginger, chocolate.", cook: "Sauté in oil to disperse capsule heat or slice thin raw" },
    { name: "Sambal", img: "/sambal.png", category: "Spices", taste: "Fiery · bright acidity · raw chili heat · salty", pairs: "Pairs with ketjap manis, lime, ginger, garlic, coconut.", cook: "Stir into stir-fries, spoon over finished dishes, or mix into marinades" },
    { name: "Salt", img: "/cumin.png", category: "Spices", taste: "Pure clean mineral salinity · flavor enhancer", pairs: "Pairs with everything. Balances sweetness, cuts bitterness, and amplifies umami.", cook: "Season throughout cooking to extract moisture and draw flavors together" },
    { name: "Black Pepper", img: "/img-3.jpg", category: "Spices", taste: "Pungent heat · woody · piney aromatics", pairs: "Pairs with salt, beef, strawberry, lemon, butter, olive oil.", cook: "Grind fresh over raw meats before cooking or finish dishes with a coarse grind" },
    // Acids
    { name: "Lemon", img: "/lemon.png", category: "Acids", taste: "Zesty · sharp · floral · clean", pairs: "Lifts olive oil, fish, herbs, tahini, grains, greens.", cook: "Finish dishes with fresh juice or zest" },
    { name: "Tamarind", img: "/img-5.jpg", category: "Acids", taste: "Sour-sweet · fruity", pairs: "Pairs with chili, ginger, coconut, fish.", cook: "Dissolve paste in hot water for sauces" },
    // Dairy
    { name: "Yogurt", img: "/tahini.png", category: "Dairy", taste: "Tangy · cooling · creamy", pairs: "Pairs with cumin, garlic, cucumber, mint.", cook: "Use raw as base sauce or marinade" },
    { name: "Feta", img: "/img-2.jpg", category: "Dairy", taste: "Salty · briny · sharp", pairs: "Pairs with watermelon, date, tomato, mint.", cook: "Crumble raw or bake with olive oil" },
    // Grains
    { name: "Farro", img: "/cumin.png", category: "Grains", taste: "Nutty · earthy · chewy", pairs: "Pairs with mushrooms, garlic, herbs, lemon.", cook: "Simmer in salted water like pasta" },
    // Oils & Fats
    { name: "Olive Oil", img: "/img-5.jpg", category: "Oils & fats", taste: "Grassy · peppery · rich", pairs: "Pairs with almost everything; tomato, lemon.", cook: "Use premium raw as finishing oil" },
    { name: "Crispy Chili Oil", img: "/chili-oil.png", category: "Oils & fats", taste: "Crunchy · smoky heat · toasted garlic and onion · numbing tingling sensation", pairs: "Pairs with cucumber, yogurt, egg, noodles, green onion.", cook: "Spoon raw over finished noodle bowls, fried eggs, or cold tofu salads" },
    { name: "Sesame Oil", img: "/tahini.png", category: "Oils & fats", taste: "Nutty · toasted sesame perfume · rich · aromatic", pairs: "Pairs with soy sauce, garlic, gochujang, ginger, green onion.", cook: "Use primarily as a finishing oil raw or in small quantities for sautéing" },
    // Nuts & seeds
    { name: "Almond", img: "/tahini.png", category: "Nuts & seeds", taste: "Nutty · toasted sweetness · milky", pairs: "Pairs with date, peach, tahini, lemon.", cook: "Toast in dry pan until fragrant or crush raw" },
    { name: "Pine nuts", img: "/cumin.png", category: "Nuts & seeds", taste: "Creamy · buttery · delicate woodsy aroma", pairs: "Pairs with basil, parmesan, garlic, spinach, honey.", cook: "Toast lightly in dry pan until golden-brown and shiny" },
    { name: "Peanuts", img: "/img-2.jpg", category: "Nuts & seeds", taste: "Earthy · robust roasted nuttiness · savory rich oil", pairs: "Pairs with lime, chili, ginger, soy sauce, honey.", cook: "Roast whole or crush to release aromatic oils" },
    { name: "Walnuts", img: "/img-3.jpg", category: "Nuts & seeds", taste: "Earthy · tannic astringency · rich buttery meat", pairs: "Pairs with blue cheese, peach, honey, maple, pear.", cook: "Toast to reduce bitterness or crumble raw into salads" },
    { name: "Pecan", img: "/cumin.png", category: "Nuts & seeds", taste: "Sweet woodsy undertone · buttery · rich oil", pairs: "Pairs with brown sugar, maple, butter, sweet potato, apple.", cook: "Bake into pies or roast with butter and warm spices" },
    { name: "Hazelnuts", img: "/img-4.jpg", category: "Nuts & seeds", taste: "Intensely toasted · sweet woodsy profile · rich", pairs: "Pairs with chocolate, pear, blue cheese, butter, bacon.", cook: "Roast and rub off papery skins to extract sweetness" },
    { name: "Cashew", img: "/tahini.png", category: "Nuts & seeds", taste: "Milky sweetness · soft buttery texture", pairs: "Pairs with coconut milk, curry, lime, soy sauce, chicken.", cook: "Toast dry for stir-fries or soak and blend for vegan creams" },
    // Umami ingredients
    { name: "Anchovy", img: "/img-3.jpg", category: "Umami ingredients", taste: "Deep umami · salty sea brine · rich", pairs: "Pairs with tomato, garlic, olive oil, lemon.", cook: "Melt slowly into hot oil or drape raw over toast" },
    { name: "Ketjap Manis", img: "/ketjap-manis.png", category: "Umami ingredients", taste: "Sweet · viscous · deep molasses · salty umami", pairs: "Pairs with chili, ginger, garlic, lime, peanut.", cook: "Drizzle as a finishing glaze, simmer into sauces, or use in marinades" },
    { name: "Gochujang", img: "/gochujang.png", category: "Umami ingredients", taste: "Sweet-spicy · deeply fermented · savory umami · rich thick paste", pairs: "Pairs with sesame oil, garlic, ginger, green onion, pork, tofu.", cook: "Whisk into sauces to glaze meats, stir into stews, or use as a base marinade" },
    { name: "MSG", img: "/msg.png", category: "Umami ingredients", taste: "Pure concentrated umami · savory enhancer · clean saltiness without flavor notes", pairs: "Pairs with almost anything savory; tomato, mushroom, onion, garlic.", cook: "Sprinkle a tiny pinch during cooking or as a finishing touch to savory dishes" },
    { name: "Soy Sauce", img: "/ketjap-manis.png", category: "Umami ingredients", taste: "Salty · brewed umami · rich · fermented", pairs: "Pairs with ginger, garlic, honey, brown sugar, sesame oil, salmon.", cook: "Splash into stir-fries, use as a marinade baseline, or finish noodle bowls" },
    // Sweeteners
    { name: "Honey", img: "/honey.png", category: "Sweeteners", taste: "Floral · sweet · golden · viscous", pairs: "Pairs with ginger, lemon, gochujang, soy sauce, mustard, salmon.", cook: "Drizzle raw, whisk into marinades, or use to glaze roasting meat or fish" },
    { name: "Brown Sugar", img: "/cumin.png", category: "Sweeteners", taste: "Deep caramel · warm sweetness · molasses-like", pairs: "Pairs with soy sauce, ginger, pork, salmon, chili.", cook: "Dissolve in marinades or rub on meats to create a caramelized crust under high heat" },
    // Proteins
    { name: "Salmon", img: "/img-5.jpg", category: "Proteins", taste: "Rich · fatty · buttery · savory fish", pairs: "Pairs with honey, gochujang, salt, black pepper, soy sauce, lemon.", cook: "Pan-sear skin-side down, bake with a glaze, or grill over open flame" },
];

const CATEGORIES = ["All", "Vegetables", "Fruits", "Herbs", "Spices", "Acids", "Dairy", "Grains", "Oils & fats", "Umami ingredients", "Sweeteners", "Proteins", "Nuts & seeds"];

function IngredientsIndexContent() {
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [expandedIngredient, setExpandedIngredient] = useState<string | null>(null);

    useEffect(() => {
        const categoryParam = searchParams.get('category');
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        }
    }, [searchParams]);

    const filteredIngredients = INGREDIENTS_DATA.filter((ing) => {
        const matchesSearch = ing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ing.taste.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || ing.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="page">
            <Header />

            <div className="page-header">
                <span className="section-label">Discover by ingredient</span>
                <h1>A refined atlas of taste, texture, and culinary possibility.</h1>
                <p>Search ingredients by flavor, season, category, cuisine direction, and what they naturally love to sit beside.</p>
            </div>

            <div className="sub-search">
                <div className="sub-search-bar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by tomato, sesame, acid, smoky…"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="filter-bar">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="ing-table">
                <div className="ing-table-header">
                    <span>Ingredient</span>
                    <span>Taste</span>
                    <span>Pairs with</span>
                    <span>Category</span>
                </div>

                {filteredIngredients.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-3)' }}>
                        No ingredients matching your criteria found.
                    </div>
                ) : (
                    filteredIngredients.map((ing, idx) => {
                        const isExpanded = expandedIngredient === ing.name;
                        return (
                            <div key={idx} className={`ing-row-wrapper ${isExpanded ? 'expanded' : ''}`}>
                                <div
                                    className="ing-row"
                                    onClick={() => setExpandedIngredient(isExpanded ? null : ing.name)}
                                >
                                    <span className="ing-row-name">
                                        <div className="ing-row-img-wrap">
                                            <img src={ing.img} alt={ing.name} className="ing-row-img" />
                                        </div>
                                        {ing.name}
                                        <span className="expand-indicator">{isExpanded ? '−' : '+'}</span>
                                    </span>
                                    <span className="ing-row-cell">{ing.taste}</span>
                                    <span className="ing-row-cell">{ing.pairs}</span>
                                    <span><span className="ing-row-badge">{ing.category}</span></span>
                                </div>
                                {isExpanded && (
                                    <div className="ing-detail-pane">
                                        <div className="detail-cols-grid">
                                            <div className="detail-col">
                                                <span className="detail-label">Sensory Character</span>
                                                <p className="detail-text">{ing.taste}</p>
                                            </div>
                                            <div className="detail-col">
                                                <span className="detail-label">Culinary Preparation</span>
                                                <p className="detail-text">{ing.cook}</p>
                                            </div>
                                            <div className="detail-col">
                                                <span className="detail-label">Companion Logic</span>
                                                <p className="detail-text">{ing.pairs}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>

            {/* CTA */}
            <div className="section" style={{ textAlign: 'center', paddingTop: '40px' }}>
                <p className="section-desc" style={{ margin: '0 auto 24px', maxWidth: '400px' }}>Move from ingredient to intuition.</p>
                <Link href="/pairings" className="btn-dark">Explore pairings</Link>
            </div>

            <Footer />
        </div>
    );
}

export default function IngredientsIndex() {
    return (
        <Suspense fallback={
            <div className="page" style={{ padding: '140px 48px' }}>
                <span className="section-label">Discover by ingredient</span>
                <h1>A refined atlas of taste, texture, and culinary possibility.</h1>
                <p>Loading ingredient atlas...</p>
            </div>
        }>
            <IngredientsIndexContent />
        </Suspense>
    );
}
