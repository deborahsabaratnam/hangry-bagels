import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const location = useLocation();

    const isStoryPage = location.pathname === '/our-story';

    const closeMenu = () => setMenuOpen(false);

    return (
        <header
            className={`navbar ${isStoryPage ? 'navbar-story' : ''
                }`}
        >
            <Link
                to="/"
                className="navbar-brand"
                aria-label="Hangry Bagels home"
                onClick={closeMenu}
            >
                HANGRY BAGELS
            </Link>

            <nav
                id="main-navigation"
                className={`navbar-links ${menuOpen ? 'is-open' : ''
                    }`}
                aria-label="Main navigation"
            >
                <Link
                    to="/#menu"
                    className="navbar-link"
                    onClick={closeMenu}
                >
                    Menu
                </Link>

                <Link
                    to="/our-story"
                    className={`navbar-link ${isStoryPage ? 'active-link' : ''
                        }`}
                    onClick={closeMenu}
                >
                    Our Story
                </Link>

                <Link
                    to="/#next-drop"
                    className="navbar-cta"
                    onClick={closeMenu}
                >
                    <span>Next Drop</span>

                    <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M6 18L18 6M7 6H18V17"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </Link>
            </nav>

            <button
                type="button"
                className={`navbar-toggle ${menuOpen ? 'is-active' : ''
                    }`}
                onClick={() =>
                    setMenuOpen(previous => !previous)
                }
                aria-label={
                    menuOpen ? 'Close menu' : 'Open menu'
                }
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
            >
                <span />
                <span />
            </button>
        </header>
    );
}

export default Navbar;