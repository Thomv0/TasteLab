import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div>
                    <h3 className="footer-brand-title">Taste Lab</h3>
                    <p className="footer-brand-sub">
                        A companion for cooks who want to understand why flavors belong together.
                    </p>
                </div>

                <div>
                    <span className="footer-links-title">Menu</span>
                    <div className="footer-links">
                        <Link href="/ingredients" className="footer-link">Ingredients</Link>
                        <Link href="/pairings" className="footer-link">Pairings</Link>
                        <Link href="/#pantry" className="footer-link">Categories</Link>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <span>Taste Lab — Ingredient knowledge, elegantly organized.</span>
                <span>&copy; {new Date().getFullYear()}</span>
            </div>
        </footer>
    );
}
