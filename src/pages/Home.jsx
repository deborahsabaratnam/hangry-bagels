import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import BagelAnimation from '../components/BagelAnimation';
import MonkeyMascot from '../components/MonkeyMascot';

import '../styles/Home.css';

gsap.registerPlugin(ScrollTrigger);

function Home() {

    const heroRef = useRef(null);
    const sesameSectionRef = useRef(null);
    const poppySectionRef = useRef(null);
    const flavourSectionRef = useRef(null);
    const finaleSectionRef = useRef(null);

    useLayoutEffect(() => {

        const hero = heroRef.current;
        const sesameSection = sesameSectionRef.current;
        const poppySection = poppySectionRef.current;
        const flavourSection = flavourSectionRef.current;
        const finaleSection = finaleSectionRef.current;

        if (!hero || !sesameSection) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (reducedMotion) return;

        const ctx = gsap.context(() => {

            /* ========================================
               SECTION 1 — HERO HEADLINE REVEAL
            ======================================== */

            const headlineLines = hero.querySelectorAll(
                '.hero-headline-line'
            );

            const supportingText = hero.querySelector(
                '.hero-supporting-text'
            );

            const timeline = gsap.timeline({
                delay: 0.25,
            });

            timeline.fromTo(
                headlineLines,
                {
                    yPercent: 115,
                    rotation: 2,
                },
                {
                    yPercent: 0,
                    rotation: 0,
                    duration: 1.15,
                    stagger: 0.18,
                    ease: 'power4.out',
                }
            );

            timeline.fromTo(
                supportingText,
                {
                    y: 16,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                },
                '-=0.45'
            );


            /* ========================================
               SECTION 2 — SESAME TYPOGRAPHY REVEAL
            ======================================== */

            const sesameLines = sesameSection.querySelectorAll(
                '.sesame-headline-line'
            );

            const sesameSupportingText =
                sesameSection.querySelector(
                    '.sesame-supporting-text'
                );

            const sesameLabel =
                sesameSection.querySelector(
                    '.sesame-section-label'
                );

            const sesameFooter =
                sesameSection.querySelector(
                    '.sesame-footer'
                );

            const sesameTimeline = gsap.timeline({

                scrollTrigger: {
                    trigger: sesameSection,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },

            });

            /* EDITORIAL LABEL */

            sesameTimeline.fromTo(
                sesameLabel,
                {
                    opacity: 0,
                    y: 10,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out',
                },
                0
            );

            /* MASKED HEADLINE REVEAL */

            sesameTimeline.fromTo(
                sesameLines,
                {
                    yPercent: 115,
                    rotation: 2,
                },
                {
                    yPercent: 0,
                    rotation: 0,
                    duration: 0.9,
                    stagger: 0.12,
                    ease: 'power4.out',
                },
                0.1
            );

            /* SUPPORTING PHRASE */

            sesameTimeline.fromTo(
                sesameSupportingText,
                {
                    opacity: 0,
                    y: 18,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power3.out',
                },
                0.55
            );

            /* FOOTER DETAILS */

            sesameTimeline.fromTo(
                sesameFooter,
                {
                    opacity: 0,
                },
                {
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power2.out',
                },
                0.65
            );


            /* ========================================
               SECTION 3 — POPPY TYPOGRAPHY REVEAL
            ======================================== */

            if (poppySection) {

                const poppyLines =
                    poppySection.querySelectorAll(
                        '.poppy-headline-line'
                    );

                const poppyLabel =
                    poppySection.querySelector(
                        '.poppy-section-label'
                    );

                const poppyContent =
                    poppySection.querySelector(
                        '.poppy-content'
                    );

                const poppyTimeline = gsap.timeline({

                    scrollTrigger: {
                        trigger: poppySection,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },

                });

                /* EDITORIAL LABEL */

                poppyTimeline.fromTo(
                    poppyLabel,
                    {
                        opacity: 0,
                        y: 10,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                    },
                    0
                );

                /* DRAMATIC HEADLINE REVEAL */

                poppyTimeline.fromTo(
                    poppyLines,
                    {
                        yPercent: 115,
                        rotation: 2,
                    },
                    {
                        yPercent: 0,
                        rotation: 0,
                        duration: 1,
                        stagger: 0.13,
                        ease: 'power4.out',
                    },
                    0.1
                );

                /* SUPPORTING PHRASE AND CTA */

                poppyTimeline.fromTo(
                    poppyContent,
                    {
                        opacity: 0,
                        y: 24,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    0.55
                );

            }


            /* ========================================
               SECTION 4 — FLAVOUR TYPOGRAPHY REVEAL
            ======================================== */

            if (flavourSection) {

                const flavourLines =
                    flavourSection.querySelectorAll(
                        '.flavour-headline-line'
                    );

                const flavourLabel =
                    flavourSection.querySelector(
                        '.flavour-section-label'
                    );

                const flavourSupportingText =
                    flavourSection.querySelector(
                        '.flavour-supporting-text'
                    );

                const flavourTimeline = gsap.timeline({

                    scrollTrigger: {

                        trigger: flavourSection,

                        start: 'top 85%',

                        end: 'top 15%',

                        scrub: 0.8,

                        invalidateOnRefresh: true,

                    },

                });

                /* EDITORIAL LABEL */

                flavourTimeline.fromTo(
                    flavourLabel,
                    {
                        opacity: 0,
                        y: 15,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.3,
                        ease: 'none',
                    },
                    0
                );

                /* ALTERNATING HORIZONTAL MOVEMENT */

                flavourTimeline.fromTo(
                    flavourLines,
                    {
                        xPercent: (index) =>
                            index % 2 === 0 ? -110 : 110,
                    },
                    {
                        xPercent: 0,

                        duration: 1,

                        stagger: 0.12,

                        ease: 'power2.out',

                        immediateRender: true,
                    },
                    0
                );

                /* SUPPORTING PHRASE */

                flavourTimeline.fromTo(
                    flavourSupportingText,
                    {
                        opacity: 0,
                        y: 25,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: 'none',
                    },
                    0.8
                );

            }


            /* ========================================
               SECTION 5 — GRAND FINALE REVEAL
            ======================================== */

            if (finaleSection) {

                const finaleHeadline =
                    finaleSection.querySelector(
                        '.finale-headline'
                    );

                const finaleDetails =
                    finaleSection.querySelector(
                        '.finale-details'
                    );

                const finaleTimeline = gsap.timeline({

                    scrollTrigger: {

                        trigger: finaleSection,

                        start: 'bottom 105%',

                        toggleActions:
                            'play none none reverse',

                    },

                });

                /* HEADLINE — SMOOTH FADE AND RISE */

                finaleTimeline.fromTo(
                    finaleHeadline,
                    {
                        autoAlpha: 0,
                        y: 25,
                    },
                    {
                        autoAlpha: 1,
                        y: 0,

                        duration: 0.8,

                        ease: 'power3.out',
                    },
                    0
                );

                /* SUPPORTING PHRASE AND CTA */

                finaleTimeline.fromTo(
                    finaleDetails,
                    {
                        autoAlpha: 0,
                        y: 25,
                    },
                    {
                        autoAlpha: 1,
                        y: 0,

                        duration: 0.8,

                        ease: 'power3.out',
                    },
                    0.4
                );

            }

        });


        /* ========================================
           CLEANUP ALL GSAP ANIMATIONS
        ======================================== */

        return () => ctx.revert();

    }, []);


    return (

        <main className="home" id="home">

            {/* ========================================
                SECTION 1 — HERO
            ======================================== */}

            <section
                className="home-section hero-section ivory"
                ref={heroRef}
            >

                <div className="hero-left">

                    <div className="hero-monkey">

                        <MonkeyMascot />

                    </div>

                    <div className="hero-copy">

                        <h1 className="hero-headline">

                            <span className="hero-line-mask">

                                <span className="hero-headline-line">

                                    BIG FLAVOUR.

                                </span>

                            </span>

                            <span className="hero-line-mask">

                                <span className="hero-headline-line">

                                    SMALL BATCHES.

                                </span>

                            </span>

                        </h1>

                        <p className="hero-supporting-text">

                            Baked in Colombo

                        </p>

                    </div>

                </div>


                {/* RIGHT SIDE — STATIC FRAME */}

                <div
                    className="bagel-frame"
                    aria-hidden="true"
                >

                    <span className="frame-corner corner-top-left" />

                    <span className="frame-corner corner-top-right" />

                    <span className="frame-corner corner-bottom-left" />

                    <span className="frame-corner corner-bottom-right" />

                </div>

            </section>


            {/* ========================================
                SECTION 2 — SESAME
            ======================================== */}

            <section
                className="home-section compact-section sesame-section espresso"
                ref={sesameSectionRef}
            >

                {/* EDITORIAL LABEL */}

                <div className="sesame-section-label">

                    <span className="sesame-label-number">

                        01

                    </span>

                    <span className="sesame-label-divider" />

                    <span>

                        THE GOOD STUFF

                    </span>

                </div>


                {/* MAIN POSTER COMPOSITION */}

                <div className="sesame-composition">

                    <h2 className="sesame-headline">

                        {/* LEFT HEADLINE */}

                        <span className="sesame-left">

                            <span className="sesame-line-mask">

                                <span className="sesame-headline-line">

                                    GOOD

                                </span>

                            </span>

                            <span className="sesame-line-mask">

                                <span className="sesame-headline-line">

                                    THINGS

                                </span>

                            </span>

                            <span className="sesame-line-mask">

                                <span className="sesame-headline-line">

                                    COME

                                </span>

                            </span>

                        </span>


                        {/* RIGHT HEADLINE */}

                        <span className="sesame-right">

                            <span className="sesame-line-mask">

                                <span className="sesame-headline-line">

                                    FULL

                                </span>

                            </span>

                            <span className="sesame-line-mask">

                                <span className="sesame-headline-line">

                                    CIRCLE.

                                </span>

                            </span>

                        </span>

                    </h2>


                    {/* SUPPORTING PHRASE */}

                    <p className="sesame-supporting-text">

                        Golden on the outside.

                        <br />

                        Chewy on the inside.

                        <br />

                        Never short on flavour.

                    </p>

                </div>


                {/* MINIMAL EDITORIAL FOOTER */}

                <div className="sesame-footer">

                    <span>

                        HANGRY BAGELS

                    </span>

                    <span>

                        A HOLE LOT OF GOODNESS

                    </span>

                </div>

            </section>


            {/* ========================================
                SECTION 3 — POPPY
            ======================================== */}

            <section
                className="home-section compact-section poppy-section ivory"
                ref={poppySectionRef}
            >

                {/* EDITORIAL LABEL */}

                <div className="poppy-section-label">

                    <span>02</span>

                    <span className="poppy-label-divider" />

                    <span>A LITTLE EXTRA</span>

                </div>


                {/* OVERSIZED HEADLINE */}

                <h2 className="poppy-headline">

                    <span className="poppy-line-mask">

                        <span className="poppy-headline-line">

                            NOT YOUR

                        </span>

                    </span>

                    <span className="poppy-line-mask">

                        <span className="poppy-headline-line">

                            AVERAGE

                        </span>

                    </span>

                    <span className="poppy-line-mask">

                        <span className="poppy-headline-line">

                            BAGEL .

                        </span>

                    </span>

                </h2>


                {/* SUPPORTING CONTENT */}

                <div className="poppy-content">

                    <p className="poppy-supporting-text">

                        Handcrafted in small batches.
                        Big on flavour, texture and personality.

                    </p>


                    {/* MENU CTA — CONNECTED TO MENU PAGE */}

                    <Link
                        to="/menu"
                        className="poppy-cta"
                    >

                        <span>Explore Our Menu</span>

                        <svg
                            width="20"
                            height="20"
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

                </div>

            </section>


            {/* ========================================
                SECTION 4 — GARLIC AND ONION
            ======================================== */}

            <section
                className="home-section compact-section flavour-section beige"
                ref={flavourSectionRef}
            >

                {/* EDITORIAL LABEL */}

                <div className="flavour-section-label">

                    <span>03</span>

                    <span className="flavour-label-divider" />

                    <span>TURN UP THE FLAVOUR</span>

                </div>


                {/* MONUMENTAL TYPOGRAPHY */}

                <h2 className="flavour-headline">

                    <span className="flavour-line-mask">

                        <span className="flavour-headline-line">

                            FLAVOUR.

                        </span>

                    </span>

                    <span className="flavour-line-mask">

                        <span className="flavour-headline-line">

                            WITHOUT

                        </span>

                    </span>

                    <span className="flavour-line-mask">

                        <span className="flavour-headline-line">

                            FILTERS.

                        </span>

                    </span>

                </h2>


                {/* SUPPORTING PHRASE */}

                <p className="flavour-supporting-text">

                    A little crunch.

                    <br />

                    A little kick.

                    <br />

                    A whole lot of goodness

                    <br />

                    in every bite.

                </p>

            </section>


            {/* ========================================
                SECTION 5 — SALT AND LANDING
            ======================================== */}

            <section
                className="home-section landing-section finale-section ivory"
                ref={finaleSectionRef}
            >

                <div className="finale-content">

                    {/* HEADLINE */}

                    <h2 className="finale-headline">

                        <span className="finale-line-mask">

                            <span className="finale-headline-line">

                                STILL HUNGRY?

                            </span>

                        </span>

                        <span className="finale-line-mask">

                            <span className="finale-headline-line">

                                OR JUST HANGRY?

                            </span>

                        </span>

                    </h2>


                    {/* SUPPORTING CONTENT */}

                    <div className="finale-details">

                        <p className="finale-supporting-text">

                            Small batches. Big cravings.

                            <br />

                            Catch our next drop before it's gone.

                        </p>


                        {/* CTA — CONNECTED TO PRE-ORDER PAGE */}

                        <Link
                            to="/pre-order"
                            className="finale-cta"
                        >

                            <span>GET YOUR BAGEL</span>

                            <svg
                                width="20"
                                height="20"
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

                    </div>

                </div>

            </section>


            {/* ========================================
                CONTINUOUS BAGEL ANIMATION
            ======================================== */}

            <BagelAnimation />

        </main>

    );

}

export default Home;