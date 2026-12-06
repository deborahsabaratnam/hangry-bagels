import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const INSTAGRAM_URL =
    'https://www.instagram.com/thehangrybagels/';

function ArrowIcon({ size = 17 }) {
    return (
        <svg
            width={size}
            height={size}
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
    );
}

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const location = useLocation();

    const isStoryPage =
        location.pathname === '/our-story';

    const isMenuPage =
        location.pathname === '/menu';

    const isPreOrderPage =
        location.pathname === '/pre-order';

    const closeMenu = () => setMenuOpen(false);

    const navbarClass = [
        'navbar',
        isStoryPage ? 'navbar-story' : '',
        isMenuPage ? 'navbar-menu' : '',
        isPreOrderPage ? 'navbar-preorder' : '',
    ].filter(Boolean).join(' ');

    return (
        <header className="site-header">

            {/* NEXT DROP ANNOUNCEMENT BANNER */}

            <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="announcement-banner"
                aria-label="Find our next drop on Instagram"
            >
                <span>
                    GOOD THINGS ARE BAKING.
                </span>

                <span className="announcement-link">
                    FIND OUR NEXT DROP
                </span>
            </a>

            {/* MAIN NAVIGATION */}

            <div className={navbarClass}>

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

                    {/* MENU */}

                    <Link
                        to="/menu"
                        className={`navbar-link ${isMenuPage ? 'active-link' : ''
                            }`}
                        aria-current={
                            isMenuPage ? 'page' : undefined
                        }
                        onClick={closeMenu}
                    >
                        Menu
                    </Link>

                    {/* OUR STORY */}

                    <Link
                        to="/our-story"
                        className={`navbar-link ${isStoryPage ? 'active-link' : ''
                            }`}
                        aria-current={
                            isStoryPage ? 'page' : undefined
                        }
                        onClick={closeMenu}
                    >
                        Our Story
                    </Link>

                    {/* PRE-ORDER */}

                    <Link
                        to="/pre-order"
                        className={`navbar-cta ${isPreOrderPage ? 'active-cta' : ''
                            }`}
                        aria-current={
                            isPreOrderPage ? 'page' : undefined
                        }
                        onClick={closeMenu}
                    >
                        <span>Pre-order</span>
                        <ArrowIcon />
                    </Link>

                </nav>

                {/* MOBILE MENU TOGGLE */}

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

            </div>

        </header>
    );
}

export default Navbar;