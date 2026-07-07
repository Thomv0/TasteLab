'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

interface PairingData {
    classic: { combo: string; desc: string }[];
    unexpected: { combo: string; desc: string }[];
    direction: { combination: string; result: string; profile: string };
    nodes: { name: string; kind: string; cls: string }[];
}

const PAIRINGS_DB: Record<string, PairingData> = {
    Tomato: {
        classic: [
            { combo: "Tomato + basil + olive oil", desc: "Bright acidity softened by fat and lifted by green perfume." },
            { combo: "Lemon + olive oil", desc: "Essential emulsion of citric acid and rich fat." },
            { combo: "Cumin + yogurt", desc: "Cooling cultured tang with earthy warmth." },
        ],
        unexpected: [
            { combo: "Tomato + rose + black pepper", desc: "Acid, floral lift, and spice turn freshness into something perfumed." },
        ],
        direction: {
            combination: "Tomato + basil + lemon + olive oil",
            result: "becomes a fresh Mediterranean direction — raw, bright, salted, and finished with fresh torn herbs.",
            profile: "Mediterranean"
        },
        nodes: [
            { name: "Basil", kind: "herb", cls: "g-n1" },
            { name: "Lemon", kind: "acid", cls: "g-n2" },
            { name: "Cumin", kind: "warmth", cls: "g-n3" },
            { name: "Tahini", kind: "depth", cls: "g-n4" },
            { name: "Rose", kind: "floral", cls: "g-n5" },
        ]
    },
    Aubergine: {
        classic: [
            { combo: "Aubergine + tahini + cumin", desc: "Silky vegetable depth meets roasted seed bitterness and warm spice." },
            { combo: "Aubergine + garlic + yogurt", desc: "Pungent sweetness meets cooling acid." },
            { combo: "Aubergine + pomegranate", desc: "Smoky sweetness cut by tart brightness." },
        ],
        unexpected: [
            { combo: "Aubergine + date + feta", desc: "Deep sweetness meets salty brine." },
        ],
        direction: {
            combination: "Aubergine + tahini + cumin + yogurt",
            result: "becomes a warm Levantine direction — smoky, creamy, spiced, cooled by cultured yogurt tang.",
            profile: "Levantine"
        },
        nodes: [
            { name: "Tahini", kind: "depth", cls: "g-n1" },
            { name: "Cumin", kind: "warmth", cls: "g-n2" },
            { name: "Mint", kind: "lift", cls: "g-n3" },
            { name: "Date", kind: "sweet", cls: "g-n4" },
        ]
    },
    Lemon: {
        classic: [
            { combo: "Lemon + olive oil + garlic", desc: "Sharp emulsion with pungent sweetness — a vinaigrette base." },
            { combo: "Lemon + fish + thyme", desc: "Citric acid lifts briny protein with herbal tones." },
            { combo: "Lemon + basil", desc: "Clean green perfume elevated by sharp acid." },
        ],
        unexpected: [
            { combo: "Lemon + coffee + chocolate", desc: "Citrus brightens dark roasted bitterness." },
        ],
        direction: {
            combination: "Lemon + garlic + olive oil + black pepper",
            result: "becomes a signature vinaigrette base — sharp, emulsion-smooth, and peppery for wild greens.",
            profile: "Vinaigrette"
        },
        nodes: [
            { name: "Olive oil", kind: "fat", cls: "g-n1" },
            { name: "Garlic", kind: "sweet", cls: "g-n2" },
            { name: "Fish", kind: "protein", cls: "g-n3" },
            { name: "Basil", kind: "herb", cls: "g-n4" },
        ]
    },
    Cumin: {
        classic: [
            { combo: "Cumin + coriander + lamb", desc: "Deep, spiced roast profile with rich meat." },
            { combo: "Cumin + yogurt + garlic", desc: "Cooling acid tempers warm, earthy spice." },
            { combo: "Cumin + carrot", desc: "Roasted sweetness meets nutty warmth." },
        ],
        unexpected: [
            { combo: "Cumin + apricot + lime", desc: "Fruity acid contrast with warm earth." },
        ],
        direction: {
            combination: "Cumin + coriander seed + lamb + garlic",
            result: "becomes a rich, toasted roasted meat profile — deep, spiced, satisfyingly earthy.",
            profile: "Spiced Roast"
        },
        nodes: [
            { name: "Coriander", kind: "spice", cls: "g-n1" },
            { name: "Yogurt", kind: "cool", cls: "g-n2" },
            { name: "Carrot", kind: "sweet", cls: "g-n3" },
            { name: "Lamb", kind: "meat", cls: "g-n4" },
        ]
    },
    Peach: {
        classic: [
            { combo: "Peach + prosciutto + basil", desc: "Sweet fruit, cured salt, and green perfume." },
            { combo: "Peach + burrata + olive oil", desc: "Luscious fat meets juicy stone fruit." },
            { combo: "Peach + ginger", desc: "Spicy heat lifts floral sweetness." },
        ],
        unexpected: [
            { combo: "Peach + tomato + chili", desc: "Acidic fruit mesh with bright heat." },
        ],
        direction: {
            combination: "Peach + burrata + basil + olive oil + black salt",
            result: "becomes a gorgeous summer salad direction — luscious, high-fat, herbal-cool, salted and pepper-finished.",
            profile: "Caprese Modern"
        },
        nodes: [
            { name: "Burrata", kind: "creamy", cls: "g-n1" },
            { name: "Basil", kind: "herb", cls: "g-n2" },
            { name: "Prosciutto", kind: "salt", cls: "g-n3" },
            { name: "Chili", kind: "heat", cls: "g-n4" },
        ]
    },
    Avocado: {
        classic: [
            { combo: "Avocado + tomato + lemon", desc: "Creamy fat seasoned with bright acidity and savory fruitiness." },
            { combo: "Avocado + olive oil + coriander", desc: "Emphasizes rich, buttery herbal elements." },
        ],
        unexpected: [
            { combo: "Avocado + grapefruit + mint", desc: "Heavy fat cut by bitter citric juices and wild cooling notes." },
        ],
        direction: {
            combination: "Avocado + lemon + chili + fresh coriander",
            result: "becomes a bright Levantine-Mexican direction — rich, creamy, zesty and packed with fresh green aromatics.",
            profile: "Creamy Acid"
        },
        nodes: [
            { name: "Lemon", kind: "acid", cls: "g-n1" },
            { name: "Tomato", kind: "savory", cls: "g-n2" },
            { name: "Chili", kind: "heat", cls: "g-n3" },
            { name: "Mint", kind: "cool", cls: "g-n4" },
        ]
    },
    Ginger: {
        classic: [
            { combo: "Ginger + garlic + green onion", desc: "The foundational aromatic stir-fry trio." },
            { combo: "Ginger + lemon + honey", desc: "Sharp medicinal heating brightness." },
        ],
        unexpected: [
            { combo: "Ginger + chocolate + rosemary", desc: "Intense spice heat matching dark roasted cocoa notes and pine oil." },
        ],
        direction: {
            combination: "Ginger + garlic + soy + sesame oil",
            result: "becomes a sweet, hot savory aromatic baseline for quick stir fries or high-heat roasts.",
            profile: "Aromatic Hot"
        },
        nodes: [
            { name: "Garlic", kind: "aromatic", cls: "g-n1" },
            { name: "Lemon", kind: "acid", cls: "g-n2" },
            { name: "Rosemary", kind: "pine", cls: "g-n3" },
            { name: "Cumin", kind: "warmth", cls: "g-n4" },
        ]
    },
    Mushroom: {
        classic: [
            { combo: "Mushroom + garlic + olive oil", desc: "Earth and wood tones sweetened by garlic oil." },
            { combo: "Mushroom + rosemary + butter", desc: "Heavy herbal pine resin cutting rich dairy fat and woodsy spores." },
        ],
        unexpected: [
            { combo: "Mushroom + peach + blue cheese", desc: "Sweet stone fruit contrasting rich moldy density and earthy umami." },
        ],
        direction: {
            combination: "Mushroom + garlic + rosemary + olive oil",
            result: "becomes a forest floor savory direction — deep, savory, earthy, and highly herbaceous.",
            profile: "Forest Savory"
        },
        nodes: [
            { name: "Garlic", kind: "aromatic", cls: "g-n1" },
            { name: "Farro", kind: "grain", cls: "g-n2" },
            { name: "Olive oil", kind: "fat", cls: "g-n3" },
            { name: "Rosemary", kind: "pine", cls: "g-n4" },
        ]
    },
    "Ketjap Manis": {
        classic: [
            { combo: "Ketjap Manis + ginger + garlic", desc: "Foundational Indonesian stir-fry seasoning base." },
            { combo: "Ketjap Manis + lime juice", desc: "Rich sweetness cut by sharp, fresh citric acid." },
            { combo: "Ketjap Manis + peanut", desc: "Sweet molasses depth wrapping around rich, toasted nuttiness." },
        ],
        unexpected: [
            { combo: "Ketjap Manis + peach + chili", desc: "Sweet stone fruit caramelized with sticky dark soy and bright spice." },
        ],
        direction: {
            combination: "Ketjap Manis + lime + garlic + peanut",
            result: "cooks down into a classic Indonesian satay baseline — sweet, nutty, zesty, and glossy.",
            profile: "Satay Glaze"
        },
        nodes: [
            { name: "Ginger", kind: "spice", cls: "g-n1" },
            { name: "Garlic", kind: "aromatic", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
            { name: "Chili", kind: "heat", cls: "g-n4" },
            { name: "Peach", kind: "sweet", cls: "g-n5" },
        ]
    },
    Sambal: {
        classic: [
            { combo: "Sambal + coconut milk", desc: "Fresh, raw chili heat tempered and rounded by creamy coconut fat." },
            { combo: "Sambal + Ketjap Manis", desc: "The ultimate hot-sweet balance for Southeast Asian dishes." },
            { combo: "Sambal + lime juice", desc: "Tangy, sharp heat that wakes up grilled proteins." },
        ],
        unexpected: [
            { combo: "Sambal + avocado + egg", desc: "Rich, creamy fat layered with sharp chili heat and yolk." },
        ],
        direction: {
            combination: "Sambal + Ketjap Manis + garlic + lime",
            result: "creates a fiery, sticky-sweet glaze that caramelizes gorgeously under direct heat.",
            profile: "Indo Glaze"
        },
        nodes: [
            { name: "Coconut milk", kind: "fat", cls: "g-n1" },
            { name: "Ketjap Manis", kind: "sweet", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
            { name: "Avocado", kind: "creamy", cls: "g-n4" },
        ]
    },
    Gochujang: {
        classic: [
            { combo: "Gochujang + sesame oil + garlic", desc: "Densely savory, nutty, and sweet-spicy Korean baseline." },
            { combo: "Gochujang + honey + ginger", desc: "Sticky, fiery glaze with sharp aromatic warmth." },
            { combo: "Gochujang + tofu", desc: "Deep fermented complexity absorbed by clean, mild protein." },
        ],
        unexpected: [
            { combo: "Gochujang + butter", desc: "Silky, dairy fat rounding out the intense fermented funk and heat." },
        ],
        direction: {
            combination: "Gochujang + sesame oil + honey + garlic",
            result: "creates a thick, sweet-spicy Korean BBQ glaze perfect for coating roasted proteins.",
            profile: "Korean BBQ"
        },
        nodes: [
            { name: "Sesame oil", kind: "oil", cls: "g-n1" },
            { name: "Ginger", kind: "spice", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Butter", kind: "dairy", cls: "g-n4" },
        ]
    },
    "Crispy Chili Oil": {
        classic: [
            { combo: "Crispy Chili Oil + noodles + green onion", desc: "Texture-heavy, aromatic heat coating chewy starches." },
            { combo: "Crispy Chili Oil + cucumber + sesame", desc: "Cooling, juicy crunch dressed with warming, textured chili seeds and garlic chips." },
            { combo: "Crispy Chili Oil + fried egg", desc: "Crisp edges and rich yolk highlighted by crunchy garlic-infused heat." },
        ],
        unexpected: [
            { combo: "Crispy Chili Oil + vanilla ice cream", desc: "Cold, sweet dairy cream contrasted with crunchy, warm, savory-spicy oil — a modernist delight." },
        ],
        direction: {
            combination: "Crispy Chili Oil + cucumber + yogurt + sesame",
            result: "becomes a textured cold salad dressing — creamy, cooling, crunchy, and smoky-hot.",
            profile: "Sichuan Cold Coat"
        },
        nodes: [
            { name: "Yogurt", kind: "cool", cls: "g-n1" },
            { name: "Cucumber", kind: "crisp", cls: "g-n2" },
            { name: "Egg", kind: "protein", cls: "g-n3" },
            { name: "Sesame", kind: "seed", cls: "g-n4" },
        ]
    },
    MSG: {
        classic: [
            { combo: "MSG + tomato", desc: "Amplifies the natural glutamates of tomato, creating an explosive savory taste." },
            { combo: "MSG + mushroom", desc: "Deepens the woodland, earthy umami notes into a rich broth." },
            { combo: "MSG + chicken broth", desc: "Transforms simple stock into a rich, full-bodied savory experience." },
        ],
        unexpected: [
            { combo: "MSG + caramel + salt", desc: "Supercharges sweet-salty caramel with a deep, mouth-watering background dimension." },
        ],
        direction: {
            combination: "MSG + mushroom + garlic + soy sauce",
            result: "becomes a concentrated umami powerhouse — rich, savory, and incredibly deep for grain bowls.",
            profile: "High Umami"
        },
        nodes: [
            { name: "Tomato", kind: "acid", cls: "g-n1" },
            { name: "Mushroom", kind: "earth", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Basil", kind: "herb", cls: "g-n4" },
        ]
    },
    Honey: {
        classic: [
            { combo: "Honey + lemon + ginger", desc: "Classic warm soothing aromatic combination." },
            { combo: "Honey + soy sauce + garlic", desc: "Foundational sweet-savory glaze for stir-fries." },
        ],
        unexpected: [
            { combo: "Honey + blue cheese", desc: "Bold, salty mold contrasted with sweet, floral nectar." },
        ],
        direction: {
            combination: "Honey + lemon + ginger + garlic",
            result: "creates a glaze that caramelizes into a glossy, sweet-n-sour coat.",
            profile: "Sweet Aromatic"
        },
        nodes: [
            { name: "Lemon", kind: "acid", cls: "g-n1" },
            { name: "Ginger", kind: "spice", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Soy Sauce", kind: "umami", cls: "g-n4" },
        ]
    },
    "Brown Sugar": {
        classic: [
            { combo: "Brown sugar + soy sauce + ginger", desc: "Sweet-savory teriyaki style profile." },
            { combo: "Brown sugar + chili + smoked paprika", desc: "Standard caramelized BBQ dry rub." },
        ],
        unexpected: [
            { combo: "Brown sugar + bacon + cayenne", desc: "Sweet, salty, smoky, and hot candied bacon." },
        ],
        direction: {
            combination: "Brown Sugar + soy sauce + ginger + garlic",
            result: "thickens into a sweet, glossy teriyaki glaze.",
            profile: "Teriyaki"
        },
        nodes: [
            { name: "Soy Sauce", kind: "umami", cls: "g-n1" },
            { name: "Ginger", kind: "spice", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Chili", kind: "heat", cls: "g-n4" },
        ]
    },
    "Soy Sauce": {
        classic: [
            { combo: "Soy sauce + sesame oil + garlic", desc: "Foundational Asian savory aromatic baseline." },
            { combo: "Soy sauce + honey + ginger", desc: "Sweet-savory, slightly spicy stir-fry glaze." },
        ],
        unexpected: [
            { combo: "Soy sauce + vanilla ice cream", desc: "An intriguing savory-caramel umami note on sweet dairy." },
        ],
        direction: {
            combination: "Soy sauce + sesame oil + honey + garlic",
            result: "creates the baseline for a classic teriyaki or glaze style sauce.",
            profile: "Savory Glaze"
        },
        nodes: [
            { name: "Sesame Oil", kind: "oil", cls: "g-n1" },
            { name: "Honey", kind: "sweet", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Ginger", kind: "spice", cls: "g-n4" },
        ]
    },
    Salmon: {
        classic: [
            { combo: "Salmon + lemon + dill", desc: "Bright citrus acid cutting through rich, fatty fish profile." },
            { combo: "Salmon + Honey + Gochujang + Salt and Pepper", desc: "Spicy, sweet, sticky caramelized glaze on rich, savory salmon." },
        ],
        unexpected: [
            { combo: "Salmon + orange + juniper", desc: "Bright, zesty, gin-like floral notes pairing with clean marine fat." },
        ],
        direction: {
            combination: "Salmon + Honey + Gochujang + Sesame oil + Salt + Pepper",
            result: "becomes a spicy, caramelized Korean-style glazed salmon.",
            profile: "Glazed Red Fish"
        },
        nodes: [
            { name: "Honey", kind: "sweet", cls: "g-n1" },
            { name: "Gochujang", kind: "heat", cls: "g-n2" },
            { name: "Sesame Oil", kind: "oil", cls: "g-n3" },
            { name: "Lemon", kind: "acid", cls: "g-n4" },
        ]
    },
    Salt: {
        classic: [
            { combo: "Salt + black pepper", desc: "The absolute foundational seasoning combination for any protein." },
            { combo: "Salt + caramel", desc: "Slight salinity boosting deep sweet burnt sugar flavor." },
        ],
        unexpected: [
            { combo: "Salt + watermelon", desc: "A tiny pinch amplifies sweet juiciness and cuts raw rind flavor." },
        ],
        direction: {
            combination: "Salt + black pepper + olive oil",
            result: "serves as the foundational seasoning base for any roasted vegetable or protein.",
            profile: "Foundational"
        },
        nodes: [
            { name: "Black Pepper", kind: "spice", cls: "g-n1" },
            { name: "Olive Oil", kind: "fat", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
        ]
    },
    "Black Pepper": {
        classic: [
            { combo: "Black pepper + salt", desc: "Foundational seasoning duo." },
            { combo: "Black pepper + butter + parmesan", desc: "Classic Cacio e Pepe flavor profile." },
        ],
        unexpected: [
            { combo: "Black pepper + strawberry + balsamic", desc: "Fruity sweet acid contrasted with sharp woodsy heat." },
        ],
        direction: {
            combination: "Black pepper + salt + butter + garlic",
            result: "becomes a rich, peppery steakhouse pan sauce.",
            profile: "Peppery Butter"
        },
        nodes: [
            { name: "Salt", kind: "mineral", cls: "g-n1" },
            { name: "Garlic", kind: "aromatic", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
        ]
    },
    "Sesame Oil": {
        classic: [
            { combo: "Sesame oil + soy sauce + garlic", desc: "Foundational toasted savory aromatics." },
            { combo: "Sesame oil + gochujang", desc: "Toasted nuttiness rounding out intense fermented heat." },
        ],
        unexpected: [
            { combo: "Sesame oil + dark chocolate", desc: "Intense nutty notes elevating deep cocoa bitterness." },
        ],
        direction: {
            combination: "Sesame oil + soy sauce + honey + garlic",
            result: "forms a nutty, sweet-savory stir-fry coat.",
            profile: "Toasted Savory"
        },
        nodes: [
            { name: "Soy Sauce", kind: "umami", cls: "g-n1" },
            { name: "Gochujang", kind: "heat", cls: "g-n2" },
            { name: "Garlic", kind: "aromatic", cls: "g-n3" },
            { name: "Ginger", kind: "spice", cls: "g-n4" },
        ]
    },
    "Pine nuts": {
        classic: [
            { combo: "Pine nuts + basil + parmesan", desc: "The foundational pesto genovese profile." },
            { combo: "Pine nuts + aubergine + garlic", desc: "Sweet, soft roasted nightshade lifted by rich, buttery crunch." },
        ],
        unexpected: [
            { combo: "Pine nuts + peach + rosemary", desc: "Sweet stone fruit with resinous evergreen oil and warm rich kernels." },
        ],
        direction: {
            combination: "Pine nuts + basil + garlic + parmesan + olive oil",
            result: "forms a classic uncooked Genovese pesto sauce.",
            profile: "Pesto"
        },
        nodes: [
            { name: "Basil", kind: "herb", cls: "g-n1" },
            { name: "Garlic", kind: "aromatic", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
            { name: "Olive oil", kind: "fat", cls: "g-n4" },
        ]
    },
    Peanuts: {
        classic: [
            { combo: "Peanuts + lime juice + chili + ginger", desc: "Classic Southeast Asian dressing profile." },
            { combo: "Peanuts + honey", desc: "Classic sweet and salty nutty combination." },
        ],
        unexpected: [
            { combo: "Peanuts + cucumber", desc: "Refreshing, watery crispness dressed with crushed roasted oil-heavy kernels." },
        ],
        direction: {
            combination: "Peanuts + lime + chili + soy sauce + honey",
            result: "creates a rich, crunchy Southeast Asian dressing base.",
            profile: "Satay Style"
        },
        nodes: [
            { name: "Lemon", kind: "acid", cls: "g-n1" },
            { name: "Chili", kind: "heat", cls: "g-n2" },
            { name: "Ginger", kind: "spice", cls: "g-n3" },
            { name: "Soy Sauce", kind: "umami", cls: "g-n4" },
        ]
    },
    Walnuts: {
        classic: [
            { combo: "Walnuts + blue cheese + peach", desc: "Bitter woody crunch with pungent creamy mold and sweet fruit." },
            { combo: "Walnuts + pear + honey", desc: "Autumnal sweet floral fragrance lifted by robust woody tannin." },
        ],
        unexpected: [
            { combo: "Walnuts + tomato + pomegranate", desc: "Rich earthy paste balancing juicy nightshade acid and tart arils." },
        ],
        direction: {
            combination: "Walnuts + garlic + pomegranate + olive oil",
            result: "blends into a rich Levantine Muhammara-style paste.",
            profile: "Levantine Nut Paste"
        },
        nodes: [
            { name: "Peach", kind: "sweet", cls: "g-n1" },
            { name: "Garlic", kind: "aromatic", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
            { name: "Olive oil", kind: "fat", cls: "g-n4" },
        ]
    },
    Pecan: {
        classic: [
            { combo: "Pecan + brown sugar + butter", desc: "Foundational caramelized praline and baking profile." },
            { combo: "Pecan + sweet potato + maple", desc: "Rich, sweet, earthy starch topped with toasted woodsy crunch." },
        ],
        unexpected: [
            { combo: "Pecan + goat cheese + apple", desc: "Tangy, young dairy cut by sweet orchard fruit and heavy dry oils." },
        ],
        direction: {
            combination: "Pecan + brown sugar + butter + cinnamon",
            result: "caramelizes into a rich, sweet southern praline coating.",
            profile: "Caramelized Nut"
        },
        nodes: [
            { name: "Brown Sugar", kind: "sweet", cls: "g-n1" },
            { name: "Butter", kind: "fat", cls: "g-n2" },
            { name: "Apple", kind: "fruit", cls: "g-n3" },
        ]
    },
    Hazelnuts: {
        classic: [
            { combo: "Hazelnuts + chocolate", desc: "The classic gianduja/Nutella sweet roasting match." },
            { combo: "Hazelnuts + pear", desc: "Light, sweet orchard crispness highlighted by rich, buttery wood." },
        ],
        unexpected: [
            { combo: "Hazelnuts + brussels sprouts + bacon", desc: "Charred bitter brassica and cured fat finished with toasted woodsy crunch." },
        ],
        direction: {
            combination: "Hazelnuts + chocolate + brown sugar + butter",
            result: "melts into a luxurious, toasted gianduja chocolate spread.",
            profile: "Gianduja"
        },
        nodes: [
            { name: "Brown Sugar", kind: "sweet", cls: "g-n1" },
            { name: "Butter", kind: "fat", cls: "g-n2" },
        ]
    },
    Cashew: {
        classic: [
            { combo: "Cashew + coconut milk + curry paste", desc: "Rich, smooth creaminess thickening spicy Southeast Asian broths." },
            { combo: "Cashew + soy sauce + chicken", desc: "Foundational savory Chinese stir-fry crunch." },
        ],
        unexpected: [
            { combo: "Cashew + lime + chili + mint", desc: "Zesty, raw heat cutting through sweet, creamy roasted kernels." },
        ],
        direction: {
            combination: "Cashew + coconut milk + lime + coriander",
            result: "purees into a rich, dairy-free vegan crema or curry broth base.",
            profile: "Creamy Vegan Base"
        },
        nodes: [
            { name: "Coconut milk", kind: "fat", cls: "g-n1" },
            { name: "Soy Sauce", kind: "umami", cls: "g-n2" },
            { name: "Lemon", kind: "acid", cls: "g-n3" },
            { name: "Chili", kind: "heat", cls: "g-n4" },
        ]
    }
};

export default function PairingsExplorer() {
    const [activeBase, setActiveBase] = useState<string>('Aubergine');
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const data = PAIRINGS_DB[activeBase];

    const getActiveExplainer = () => {
        if (!activeNode) return 'Select a satellite node to view its pairing characteristics.';

        // Find a pairing in classic or unexpected that contains the node name
        const allPairings = [...data.classic, ...data.unexpected];
        const match = allPairings.find(item =>
            item.combo.toLowerCase().includes(activeNode.toLowerCase())
        );

        return match ? match.desc : `A flavor connection between ${activeBase} and ${activeNode}.`;
    };

    return (
        <div className="page">
            <Header />

            <div className="page-header">
                <span className="section-label">Discover flavor logic</span>
                <h1>Pair ingredients by feeling, contrast, and resonance.</h1>
                <p>Explore what belongs together: the obvious, the traditional, and the quietly surprising combinations that make a dish feel composed.</p>
            </div>

            <div className="sub-search">
                <div className="sub-search-bar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input type="text" placeholder="Start with tomato, aubergine, cumin…" readOnly />
                </div>
            </div>

            <div className="filter-bar">
                {Object.keys(PAIRINGS_DB).map((name) => (
                    <button
                        key={name}
                        className={`filter-btn ${activeBase === name ? 'active' : ''}`}
                        onClick={() => { setActiveBase(name); setActiveNode(null); }}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {/* Graph + Pairing area */}
            <div className="section">
                <div className="flavor-inner">
                    {/* Graph */}
                    <div className="graph-wrap">
                        <div className="graph-area">
                            <div className="g-center">
                                <span>Anchor</span>
                                <strong style={{ display: 'block', fontSize: '1.1rem' }}>{activeBase}</strong>
                            </div>
                            {data.nodes.map((node) => (
                                <div
                                    key={node.name}
                                    className={`g-node ${node.cls} ${activeNode === node.name ? 'active' : ''}`}
                                    onClick={() => setActiveNode(activeNode === node.name ? null : node.name)}
                                >
                                    <span className="g-node-name">{node.name}</span>
                                    <span className="g-node-kind">{node.kind}</span>
                                </div>
                            ))}
                        </div>
                        <div className="graph-explainer">
                            <strong>{activeBase} + {activeNode || '...'}</strong>
                            <p>{getActiveExplainer()}</p>
                        </div>
                    </div>

                    {/* Pairing lists */}
                    <div>
                        <span className="section-label">From classic memory to unexpected direction.</span>
                        <div className="pair-boxes" style={{ marginTop: '24px' }}>
                            <div className="pair-box">
                                <h4 className="pair-box-title">Classic</h4>
                                <div className="pair-list">
                                    {data.classic.map((item, idx) => (
                                        <div key={idx} className="pair-item" title={item.desc}>{item.combo}</div>
                                    ))}
                                </div>
                            </div>
                            <div className="pair-box">
                                <h4 className="pair-box-title">Unexpected</h4>
                                <div className="pair-list">
                                    {data.unexpected.map((item, idx) => (
                                        <div key={idx} className="pair-item" title={item.desc}>{item.combo}</div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Pairing descriptions */}
                        <div style={{ marginTop: '32px' }}>
                            {[...data.classic, ...data.unexpected].map((item, idx) => (
                                <div key={idx} className="ing-row" style={{ gridTemplateColumns: '1fr 1fr' }}>
                                    <span className="ing-row-name" style={{ fontFamily: 'var(--serif)', fontSize: '1.05rem' }}>
                                        {item.combo}
                                    </span>
                                    <span className="ing-row-cell">{item.desc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Direction Card */}
            <div className="section">
                <div className="direction-grid" style={{ maxWidth: '100%' }}>
                    <div className="dir-card" style={{ gridColumn: '1 / -1' }}>
                        <div>
                            <h3 className="dir-combo">{data.direction.combination}</h3>
                            <span className="dir-arrow">→</span>
                            <p className="dir-becomes">becomes</p>
                            <p className="dir-result">{data.direction.result}</p>
                        </div>
                        <span className="dir-badge">{data.direction.profile} Taste Direction</span>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="section" style={{ textAlign: 'center', paddingTop: '40px' }}>
                <p className="section-desc" style={{ margin: '0 auto 24px', maxWidth: '400px' }}>Build dishes from flavor logic, not instructions.</p>
                <Link href="/ingredients" className="btn-dark">Discover ingredients</Link>
            </div>

            <Footer />
        </div>
    );
}
