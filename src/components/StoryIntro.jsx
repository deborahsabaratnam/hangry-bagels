
import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/StoryIntro.css';

gsap.registerPlugin(ScrollTrigger);

const bagelImage =
    `${import.meta.env.BASE_URL}images/bagels/bagel-avocado-egg.webp`;

const firstHeadline = 'IT ALL STARTED';
const secondHeadline = 'WITH A CRAVING';

const letterShapes = [
    { y: 8, rotation: -8, scaleY: 0.94 },
    { y: -3, rotation: -5, scaleY: 1.04 },
    { y: -12, rotation: -2, scaleY: 1.12 },
    { y: -15, rotation: 2, scaleY: 1.14 },
    { y: -10, rotation: 4, scaleY: 1.06 },
    { y: 0, rotation: 5, scaleY: 1 },
    { y: 10, rotation: 4, scaleY: 0.96 },
    { y: 16, rotation: 2, scaleY: 0.92 },
    { y: 18, rotation: -1, scaleY: 0.94 },
    { y: 12, rotation: -3, scaleY: 1 },
    { y: 3, rotation: -4, scaleY: 1.08 },
    { y: -7, rotation: -3, scaleY: 1.12 },
    { y: -12, rotation: 1, scaleY: 1.06 },
];

function StoryIntro() {

    const introRef = useRef(null);
    const bagelRef = useRef(null);
    const bagelWrapperRef = useRef(null);
    const headlineRef = useRef(null);
    const waveRef = useRef(null);
    const labelRef = useRef(null);
    const descriptionRef = useRef(null);

    useLayoutEffect(() => {

        const media = gsap.matchMedia();

        media.add(
            {
                mobile: '(max-width: 768px)',
                desktop: '(min-width: 769px)',
                motion: '(prefers-reduced-motion: no-preference)',
            },
            (context) => {

                const { mobile, motion } =
                    context.conditions;

                if (!motion) return;

                const ctx = gsap.context(() => {

                    const firstLetters =
                        headlineRef.current.querySelectorAll(
                            '.story-intro-letter'
                        );

                    const waveLetters =
                        waveRef.current.querySelectorAll(
                            '.story-wave-letter'
                        );

                    /* ==================================
                       INITIAL STATES
                    ================================== */

                    gsap.set(waveLetters, {
                        opacity: 0,
                    });

                    gsap.set(descriptionRef.current, {
                        opacity: 0,
                        y: 20,
                    });

                    /* ==================================
                       PAGE ENTRANCE
                    ================================== */

                    const entrance = gsap.timeline({
                        defaults: {
                            ease: 'power3.out',
                        },
                    });

                    entrance

                        .from(labelRef.current, {
                            y: -12,
                            opacity: 0,
                            duration: 0.5,
                        }, 0)

                        .from(bagelRef.current, {
                            x: -100,
                            rotation: -20,
                            duration: 1,
                        }, 0)

                        .from(firstLetters, {
                            yPercent: 110,
                            rotation: 5,
                            opacity: 0,
                            duration: 0.75,
                            stagger: 0.035,
                        }, 0.1);

                    /* ==================================
                       CALCULATE LETTER ORIGIN
                    ================================== */

                    function getOrigin(element, axis) {

                        const bagelRect =
                            bagelWrapperRef.current
                                .getBoundingClientRect();

                        const letterRect =
                            element.getBoundingClientRect();

                        const currentX =
                            Number(
                                gsap.getProperty(element, 'x')
                            ) || 0;

                        const currentY =
                            Number(
                                gsap.getProperty(element, 'y')
                            ) || 0;

                        if (axis === 'x') {

                            return (
                                bagelRect.left +
                                bagelRect.width * 0.65 -
                                (
                                    letterRect.left +
                                    letterRect.width / 2 -
                                    currentX
                                )
                            );
                        }

                        return (
                            bagelRect.top +
                            bagelRect.height * 0.5 -
                            (
                                letterRect.top +
                                letterRect.height / 2 -
                                currentY
                            )
                        );
                    }

                    /* ==================================
                       SCROLL TIMELINE
                    ================================== */

                    const timeline = gsap.timeline({

                        scrollTrigger: {
                            trigger: introRef.current,

                            start: 'top top',

                            end: 'bottom bottom',

                            scrub: 0.7,

                            invalidateOnRefresh: true,
                        },

                    });

                    /* ==================================
                       INITIAL READING TIME
                    ================================== */

                    timeline.to({}, {
                        duration: 0.4,
                    });

                    /* ==================================
                       BAGEL ROTATION
                    ================================== */

                    timeline.to(bagelRef.current, {
                        rotation: 12,
                        duration: 2.5,
                        ease: 'none',
                    }, 0.4);

                    /* ==================================
                       WAVY LETTER REVEAL
                    ================================== */

                    timeline.fromTo(

                        waveLetters,

                        {
                            x: (_, element) =>
                                getOrigin(element, 'x'),

                            y: (_, element) =>
                                getOrigin(element, 'y'),

                            scale: 0.2,

                            rotation: -35,

                            opacity: 0,
                        },

                        {
                            x: 0,

                            y: index =>
                                letterShapes[
                                    index % letterShapes.length
                                ].y *
                                (mobile ? 0.18 : 1),

                            rotation: index =>
                                letterShapes[
                                    index % letterShapes.length
                                ].rotation *
                                (mobile ? 0.2 : 1),

                            scaleX: 1,

                            scaleY: index =>
                                mobile
                                    ? 1
                                    : letterShapes[
                                        index % letterShapes.length
                                    ].scaleY,

                            opacity: 1,

                            duration: 1.5,

                            stagger: 0.1,

                            ease: 'power2.out',

                            immediateRender: false,
                        },

                        0.4

                    );

                    /* ==================================
                       SUPPORTING DESCRIPTION
                    ================================== */

                    timeline.to(descriptionRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.65,
                        ease: 'power2.out',
                    });

                    /* ==================================
                       FINAL COMPOSITION HOLD

                       Shorter hold on mobile.
                    ================================== */

                    timeline.to({}, {
                        duration: mobile ? 0.6 : 2.5,
                    });

                }, introRef);

                /* ==================================
                   REFRESH AFTER FONT LOADING
                ================================== */

                let active = true;

                document.fonts.ready.then(() => {

                    if (active) {
                        ScrollTrigger.refresh();
                    }

                });

                return () => {
                    active = false;
                    ctx.revert();
                };
            }
        );

        return () => media.revert();

    }, []);

    /* ==================================
       COMPONENT MARKUP
    ================================== */

    return (

        <section
            className="story-intro"
            ref={introRef}
        >

            <div className="story-intro-sticky">

                {/* BAGEL */}

                <div
                    className="story-intro-bagel-wrapper"
                    ref={bagelWrapperRef}
                >

                    <img
                        ref={bagelRef}
                        className="story-intro-bagel"
                        src={bagelImage}
                        alt="Avocado and egg bagel"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* MAIN CONTENT */}

                <div className="story-intro-content">

                    <p
                        className="story-intro-label"
                        ref={labelRef}
                    >
                        THE BAGEL CHRONICLES
                    </p>

                    <h1
                        className="story-intro-headline"
                        aria-label="It all started with a craving."
                    >

                        {/* FIRST HEADLINE */}

                        <span
                            className="story-intro-first-line"
                            ref={headlineRef}
                            aria-hidden="true"
                        >

                            {firstHeadline.split(' ').map(
                                (word, wordIndex) => (

                                    <span
                                        className="story-intro-word"
                                        key={wordIndex}
                                    >

                                        {word.split('').map(
                                            (letter, index) => (

                                                <span
                                                    className="story-intro-letter"
                                                    key={index}
                                                >
                                                    {letter}
                                                </span>

                                            )
                                        )}

                                    </span>

                                )
                            )}

                        </span>

                        {/* WAVY SECOND HEADLINE */}

                        <span
                            className="story-intro-second-line"
                            ref={waveRef}
                            aria-hidden="true"
                        >

                            {secondHeadline.split(' ').map(
                                (word, wordIndex) => (

                                    <span
                                        className="story-wave-word"
                                        key={wordIndex}
                                    >

                                        {word.split('').map(
                                            (letter, index) => (

                                                <span
                                                    className="story-wave-letter"
                                                    key={index}
                                                >
                                                    {letter}
                                                </span>

                                            )
                                        )}

                                    </span>

                                )
                            )}

                        </span>

                    </h1>

                    {/* SUPPORTING DESCRIPTION */}

                    <p
                        className="story-intro-description"
                        ref={descriptionRef}
                    >
                        A not-so-perfect recipe for a pretty good story.
                    </p>

                </div>

                {/* SCROLL INDICATOR */}

                <div
                    className="story-intro-scroll"
                    aria-hidden="true"
                >

                    <span>SCROLL TO DISCOVER</span>

                    <div className="story-intro-scroll-circle">

                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path
                                d="M12 3V21M5 14L12 21L19 14"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>

                    </div>

                </div>

            </div>

        </section>

    );
}

export default StoryIntro;
