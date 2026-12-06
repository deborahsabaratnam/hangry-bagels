import { Link } from 'react-router-dom';

import '../styles/Footer.css';

const INSTAGRAM_URL =
    'https://www.instagram.com/thehangrybagels/';

const WHATSAPP_URL =
    'https://wa.me/94776307288';


/* ========================================
   ARROW ICON
======================================== */

function ArrowIcon({ size = 16 }) {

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


/* ========================================
   FOOTER
======================================== */

function Footer() {

    const currentYear = new Date().getFullYear();

    return (

        <footer className="hangry-footer">

            <div className="hangry-footer-inner">

                {/* ========================================
                   UPPER FOOTER
                ======================================== */}

                <div className="hangry-footer-top">

                    {/* BRAND INTRODUCTION */}

                    <div className="hangry-footer-intro">

                        <span className="hangry-footer-eyebrow">

                            GOOD THINGS ARE BAKING.

                        </span>

                        <h2 className="hangry-footer-headline">

                            STAY HANGRY.

                        </h2>

                        <p className="hangry-footer-description">

                            Small batches. Big bagel energy.

                            <br />

                            Baked with love in Colombo.

                        </p>

                        <Link
                            to="/pre-order"
                            className="hangry-footer-cta"
                        >

                            <span>GET YOUR BAGEL</span>

                        </Link>

                    </div>


                    {/* NAVIGATION */}

                    <nav
                        className="hangry-footer-navigation"
                        aria-label="Footer navigation"
                    >

                        <h3>EXPLORE</h3>

                        <Link to="/">
                            Home
                        </Link>

                        <Link to="/menu">
                            Menu
                        </Link>

                        <Link to="/our-story">
                            Our Story
                        </Link>

                        <Link to="/pre-order">
                            Pre-order
                        </Link>

                    </nav>


                    {/* SOCIAL LINKS */}

                    <div className="hangry-footer-contact">

                        <h3>SAY HELLO</h3>

                        <a
                            href={INSTAGRAM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            Instagram

                        </a>

                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            WhatsApp

                        </a>

                        <span className="hangry-footer-location">

                            Colombo, Sri Lanka

                        </span>


                    </div>

                </div>


                {/* ========================================
                   OVERSIZED BRAND WORDMARK
                ======================================== */}

                <div className="hangry-footer-brand">

                    <Link
                        to="/"
                        aria-label="Hangry Bagels home"
                    >

                        HANGRY BAGELS

                    </Link>

                </div>


                {/* ========================================
                   BOTTOM FOOTER
                ======================================== */}

                <div className="hangry-footer-bottom">

                    <p>

                        © {currentYear} Hangry Bagels.
                        All rights reserved.

                    </p>

                    <p className="hangry-footer-credit">

                        Designed &amp; developed by{' '}

                        <strong>

                            deborah develops.

                        </strong>

                    </p>

                </div>

            </div>

        </footer>

    );
}

export default Footer;