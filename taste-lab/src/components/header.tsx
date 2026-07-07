import Link from 'next/link';

export default function Header() {
    return (
        <header className="navbar">
            <Link href="/" className="brand">
                <div className="dot" />
                <span className="brand-name">Taste Lab</span>
            </Link>

            <nav className="nav-links">
                <Link href="/ingredients" className="nav-link">Ingredients</Link>
                <Link href="/pairings" className="nav-link">Pairings</Link>
                <Link href="/#pantry" className="nav-link">Categories</Link>
            </nav>

        </header>
    );
}