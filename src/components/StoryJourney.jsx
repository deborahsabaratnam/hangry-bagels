import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import StorySceneOne from './StorySceneOne';
import StorySceneTwo from './StorySceneTwo';
import StorySceneThree from './StorySceneThree';
import StorySceneFour from './StorySceneFour';
import StorySceneFive from './StorySceneFive';
import StorySceneSix from './StorySceneSix';

import '../styles/StoryJourney.css';

gsap.registerPlugin(ScrollTrigger);

// ==================================
// STORY SCENE COMPONENTS
// ==================================

const storyScenes = [
    StorySceneOne,
    StorySceneTwo,
    StorySceneThree,
    StorySceneFour,
    StorySceneFive,
    StorySceneSix,
];

// ==================================
// STORY BACKGROUND COLOURS
// ==================================

const sceneBackgrounds = [
    '#F5E9D7', // Scene 01 — Warm ivory
    '#F2D9B5', // Scene 02 — Biscuit cream
    '#DDB78F', // Scene 03 — Toasted caramel
    '#EAD3B5', // Scene 04 — Warm almond
    '#F5DFAC', // Scene 05 — Honey cream
    '#F5D77C', // Scene 06 — Golden honey
];

function StoryJourney({ backgroundRef }) {

    const journeyRef = useRef(null);
    const stageRef = useRef(null);

    useLayoutEffect(() => {

        const media = gsap.matchMedia();

        media.add(
            '(prefers-reduced-motion: no-preference)',
            () => {

                const ctx = gsap.context(() => {

                    const stage = stageRef.current;
                    const background = backgroundRef.current;

                    if (!stage || !background) return;

                    const scenes = gsap.utils.toArray(
                        '.journey-scene',
                        stage
                    );

                    if (!scenes.length) return;

                    // Initialise the story background.

                    gsap.set(background, {
                        '--scene-background': sceneBackgrounds[0],
                    });

                    const select = (selector) =>
                        stage.querySelector(selector);

                    const selectAll = (selector) =>
                        Array.from(
                            stage.querySelectorAll(selector)
                        );

                    // ==========================
                    // INITIAL SCENE STATES
                    // ==========================

                    scenes.forEach((scene, index) => {

                        gsap.set(scene, {

                            opacity: index === 0 ? 1 : 0,

                            visibility: 'visible',

                            zIndex: index + 1,

                        });

                        gsap.set(
                            scene.querySelector('.journey-image'),
                            {

                                opacity: 1,

                                y: index === 0 ? 50 : 0,

                                scale: index === 0 ? 1 : 0.75,

                                transformOrigin: 'center center',

                            }
                        );

                        gsap.set(
                            scene.querySelectorAll('.journey-reveal'),
                            {

                                opacity: 1,

                                y: 0,

                                scale: index === 0 ? 1 : 0.85,

                            }
                        );

                    });

                    // ==========================
                    // SCENE THREE ELEMENTS
                    // ==========================

                    const hourHand =
                        select('.scene-three-hour-hand');

                    const minuteHand =
                        select('.scene-three-minute-hand');

                    const rockImpact =
                        select('.scene-three-impact');

                    const sceneThreeDescription =
                        select('.scene-three-description');

                    // Native SVG rotation.
                    // Preserves the correct clock pivot.

                    gsap.set(
                        [hourHand, minuteHand].filter(Boolean),
                        {

                            attr: {
                                transform: 'rotate(0 150 150)',
                            },

                        }
                    );

                    gsap.set(rockImpact, {

                        opacity: 0,

                        scale: 0.35,

                        rotation: -12,

                        transformOrigin: 'center center',

                    });

                    gsap.set(sceneThreeDescription, {

                        opacity: 0,

                        y: 15,

                    });

                    // ==========================
                    // SCENE FOUR ELEMENTS
                    // ==========================

                    const soldOutStamp =
                        select('.scene-four-stamp');

                    const sceneFourDescription =
                        select('.scene-four-description');

                    gsap.set(soldOutStamp, {

                        opacity: 0,

                        scale: 1.6,

                        rotation: -18,

                        transformOrigin: 'center center',

                    });

                    gsap.set(sceneFourDescription, {

                        opacity: 0,

                        y: 15,

                    });

                    // ==========================
                    // SCENE FIVE ELEMENTS
                    // ==========================

                    const checkmarks =
                        selectAll('.scene-five-checkmark');

                    const checklistRows =
                        selectAll('.scene-five-checklist-row');

                    const sceneFiveWords =
                        selectAll('.scene-five-word');

                    const sceneFiveDescription =
                        select('.scene-five-description');

                    gsap.set(checkmarks, {

                        strokeDashoffset: 1,

                    });

                    gsap.set(checklistRows, {

                        opacity: 0.45,

                    });

                    gsap.set(sceneFiveWords, {

                        opacity: 0,

                        scale: 0.75,

                        transformOrigin: 'center center',

                    });

                    gsap.set(sceneFiveDescription, {

                        opacity: 0,

                        y: 15,

                    });

                    // ==========================
                    // SCENE SIX ELEMENTS
                    // ==========================

                    const certifiedBadge =
                        select('.scene-six-badge');

                    const sceneSixDescription =
                        select('.scene-six-description');

                    const confetti =
                        selectAll('.scene-six-confetti');

                    gsap.set(certifiedBadge, {

                        opacity: 0,

                        scale: 1.7,

                        rotation: -20,

                        transformOrigin: 'center center',

                    });

                    gsap.set(sceneSixDescription, {

                        opacity: 0,

                        y: 15,

                    });

                    gsap.set(confetti, {

                        opacity: 0,

                        scale: 0.5,

                        x: (index) => {

                            return index % 2 === 0
                                ? stage.clientWidth * 0.08
                                : stage.clientWidth * 0.92;

                        },

                        y: () => stage.clientHeight * 0.7,

                        rotation: 0,

                    });

                    // ==========================
                    // MASTER SCROLL TIMELINE
                    // ==========================

                    const timeline = gsap.timeline({

                        scrollTrigger: {

                            trigger: journeyRef.current,

                            start: 'top top',

                            end: 'bottom bottom',

                            scrub: 0.6,

                            invalidateOnRefresh: true,

                        },

                    });

                    // ==========================
                    // SCENE ONE ENTRANCE
                    // ==========================

                    timeline.fromTo(
                        scenes[0],
                        {

                            opacity: 0,

                        },
                        {

                            opacity: 1,

                            duration: 0.8,

                            ease: 'power2.out',

                        },
                        0
                    );

                    timeline.to(
                        scenes[0].querySelector('.journey-image'),
                        {

                            y: 0,

                            scale: 1,

                            duration: 1,

                            ease: 'power2.out',

                        },
                        0
                    );

                    timeline.to({}, {

                        duration: 1.5,

                    });

                    // ==========================
                    // ALL SCENE TRANSITIONS
                    // ==========================

                    for (
                        let index = 1;
                        index < scenes.length;
                        index++
                    ) {

                        const previousScene =
                            scenes[index - 1];

                        const currentScene =
                            scenes[index];

                        const currentImage =
                            currentScene.querySelector(
                                '.journey-image'
                            );

                        const supportingElements =
                            currentScene.querySelectorAll(
                                '.journey-reveal'
                            );

                        const transitionStart =
                            timeline.duration();

                        // Smooth background colour transition.

                        // Smooth shared background colour transition.

                        timeline.to(
                            background,
                            {
                                '--scene-background': sceneBackgrounds[index],

                                duration: 1.2,

                                ease: 'power1.inOut',
                            },
                            transitionStart
                        );

                        // Previous scene fades away.

                        timeline.to(
                            previousScene,
                            {

                                opacity: 0,

                                duration: 0.9,

                                ease: 'power1.inOut',

                            },
                            transitionStart
                        );

                        // New scene fades in.

                        timeline.to(
                            currentScene,
                            {

                                opacity: 1,

                                duration: 1,

                                ease: 'power1.inOut',

                            },
                            transitionStart
                        );

                        // Image emerges from the centre.

                        timeline.to(
                            currentImage,
                            {

                                scale: 1,

                                y: 0,

                                duration: 1.2,

                                ease: 'power2.out',

                            },
                            transitionStart
                        );

                        // Supporting elements expand.

                        timeline.to(
                            supportingElements,
                            {

                                y: 0,

                                scale: 1,

                                duration: 0.8,

                                stagger: 0.04,

                                ease: 'power2.out',

                            },
                            transitionStart + 0.15
                        );

                        // ==========================
                        // SCENE THREE — CLOCK
                        // ==========================

                        if (index === 2) {

                            const clockStart =
                                timeline.duration() + 0.15;

                            // Three full minute-hand rotations.

                            timeline.to(
                                minuteHand,
                                {

                                    attr: {

                                        transform:
                                            'rotate(1080 150 150)',

                                    },

                                    duration: 2.5,

                                    ease: 'none',

                                },
                                clockStart
                            );

                            // Three elapsed hours.

                            timeline.to(
                                hourHand,
                                {

                                    attr: {

                                        transform:
                                            'rotate(90 150 150)',

                                    },

                                    duration: 2.5,

                                    ease: 'none',

                                },
                                clockStart
                            );

                            // ROCK HARD impact.

                            const impactStart =
                                clockStart + 2.5;

                            timeline.to(
                                rockImpact,
                                {

                                    opacity: 1,

                                    scale: 1.12,

                                    rotation: 5,

                                    duration: 0.3,

                                    ease: 'power3.out',

                                },
                                impactStart
                            );

                            timeline.to(rockImpact, {

                                scale: 0.96,

                                rotation: -5,

                                duration: 0.12,

                            });

                            timeline.to(rockImpact, {

                                scale: 1.04,

                                rotation: 3,

                                duration: 0.12,

                            });

                            timeline.to(rockImpact, {

                                scale: 1,

                                rotation: 0,

                                duration: 0.2,

                                ease: 'power2.out',

                            });

                            timeline.to(sceneThreeDescription, {

                                opacity: 1,

                                y: 0,

                                duration: 0.6,

                                ease: 'power2.out',

                            });

                            timeline.to({}, {

                                duration: 1.5,

                            });

                        }

                        // ==========================
                        // SCENE FOUR — SOLD OUT
                        // ==========================

                        else if (index === 3) {

                            const stampStart =
                                timeline.duration() + 0.2;

                            timeline.to(
                                soldOutStamp,
                                {

                                    opacity: 1,

                                    scale: 0.92,

                                    rotation: 3,

                                    duration: 0.4,

                                    ease: 'power3.in',

                                },
                                stampStart
                            );

                            timeline.to(soldOutStamp, {

                                scale: 1.06,

                                rotation: -2,

                                duration: 0.15,

                                ease: 'power2.out',

                            });

                            timeline.to(soldOutStamp, {

                                scale: 1,

                                rotation: 0,

                                duration: 0.25,

                                ease: 'power2.out',

                            });

                            timeline.to(sceneFourDescription, {

                                opacity: 1,

                                y: 0,

                                duration: 0.6,

                                ease: 'power2.out',

                            });

                            timeline.to({}, {

                                duration: 1.8,

                            });

                        }

                        // ==========================
                        // SCENE FIVE — CHECKLIST
                        // ==========================

                        else if (index === 4) {

                            const checklistStart =
                                timeline.duration() + 0.15;

                            checkmarks.forEach(
                                (checkmark, itemIndex) => {

                                    const itemStart =
                                        checklistStart +
                                        itemIndex * 0.65;

                                    // Highlight current row.

                                    timeline.to(
                                        checklistRows[itemIndex],
                                        {

                                            opacity: 1,

                                            duration: 0.3,

                                            ease: 'power2.out',

                                        },
                                        itemStart
                                    );

                                    // Draw the checkmark.

                                    timeline.to(
                                        checkmark,
                                        {

                                            strokeDashoffset: 0,

                                            duration: 0.5,

                                            ease: 'power2.out',

                                        },
                                        itemStart
                                    );

                                    // Reveal corresponding word.

                                    if (sceneFiveWords[itemIndex]) {

                                        timeline.to(
                                            sceneFiveWords[itemIndex],
                                            {

                                                opacity: 1,

                                                scale: 1,

                                                duration: 0.5,

                                                ease: 'back.out(1.5)',

                                            },
                                            itemStart + 0.15
                                        );

                                    }

                                }
                            );

                            // Description after all four ticks.

                            timeline.to(sceneFiveDescription, {

                                opacity: 1,

                                y: 0,

                                duration: 0.6,

                                ease: 'power2.out',

                            });

                            timeline.to({}, {

                                duration: 1.6,

                            });

                        }

                        // ==========================
                        // SCENE SIX — CERTIFICATION
                        // ==========================

                        else if (index === 5) {

                            const badgeStart =
                                timeline.duration() + 0.2;

                            // Badge lands with impact.

                            timeline.to(
                                certifiedBadge,
                                {

                                    opacity: 1,

                                    scale: 0.9,

                                    rotation: 5,

                                    duration: 0.4,

                                    ease: 'power3.in',

                                },
                                badgeStart
                            );

                            // Small rebound.

                            timeline.to(certifiedBadge, {

                                scale: 1.08,

                                rotation: -3,

                                duration: 0.15,

                                ease: 'power2.out',

                            });

                            // Settle into position.

                            timeline.to(certifiedBadge, {

                                scale: 1,

                                rotation: 0,

                                duration: 0.25,

                                ease: 'power2.out',

                            });

                            // ======================
                            // CONFETTI CELEBRATION
                            // ======================

                            const confettiStart =
                                badgeStart + 0.4;

                            // Burst upwards from both sides.

                            timeline.to(
                                confetti,
                                {

                                    opacity: 1,

                                    scale: 1,

                                    x: (pieceIndex) => {

                                        const spread =
                                            0.1 +
                                            (
                                                (pieceIndex * 37) % 80
                                            ) / 100;

                                        return (
                                            stage.clientWidth *
                                            spread
                                        );

                                    },

                                    y: (pieceIndex) => {

                                        return (
                                            -stage.clientHeight *
                                            (
                                                0.03 +
                                                (
                                                    (pieceIndex * 17) % 35
                                                ) / 100
                                            )
                                        );

                                    },

                                    rotation: (pieceIndex) =>
                                        180 + pieceIndex * 29,

                                    duration: 0.9,

                                    stagger: {

                                        each: 0.008,

                                        from: 'start',

                                    },

                                    ease: 'power2.out',

                                },
                                confettiStart
                            );

                            // Confetti falls naturally.

                            timeline.to(
                                confetti,
                                {

                                    x: (pieceIndex) => {

                                        const spread =
                                            (
                                                (pieceIndex * 53) % 100
                                            ) / 100;

                                        return (
                                            stage.clientWidth *
                                            spread
                                        );

                                    },

                                    y: (pieceIndex) => {

                                        return (
                                            stage.clientHeight *
                                            (
                                                1.1 +
                                                (pieceIndex % 5) * 0.08
                                            )
                                        );

                                    },

                                    rotation: (pieceIndex) =>
                                        540 + pieceIndex * 45,

                                    duration: 2.1,

                                    stagger: 0.008,

                                    ease: 'power1.in',

                                },
                                confettiStart + 1.45
                            );

                            // Fade as confetti leaves viewport.

                            timeline.to(
                                confetti,
                                {

                                    opacity: 0,

                                    duration: 0.65,

                                    stagger: 0.008,

                                    ease: 'none',

                                },
                                confettiStart + 2.9
                            );

                            // Final description.

                            timeline.to(
                                sceneSixDescription,
                                {

                                    opacity: 1,

                                    y: 0,

                                    duration: 0.7,

                                    ease: 'power2.out',

                                },
                                badgeStart + 0.9
                            );

                            // Longer final scene hold.

                            timeline.to({}, {

                                duration: 2,

                            });

                        }

                        // ==========================
                        // STANDARD SCENE HOLD
                        // ==========================

                        else {

                            timeline.to({}, {

                                duration: 1.5,

                            });

                        }

                    }

                    // Final hold before releasing sticky stage.

                    timeline.to({}, {

                        duration: 0.8,

                    });

                }, journeyRef);

                // ==========================
                // REFRESH AFTER FONT LOADING
                // ==========================

                let active = true;

                document.fonts.ready.then(() => {

                    if (active) {

                        ScrollTrigger.refresh();

                    }

                });

                ScrollTrigger.refresh();

                return () => {

                    active = false;

                    ctx.revert();

                };

            }
        );

        return () => media.revert();

    }, [backgroundRef]);

    return (

        <section
            className="story-journey"
            ref={journeyRef}
            style={{

                '--scene-count': storyScenes.length,

            }}
        >

            <div
                className="story-journey-stage"
                ref={stageRef}
            >

                {storyScenes.map((Scene, index) => (

                    <div
                        className="journey-scene"
                        key={index}
                    >

                        <Scene />

                    </div>

                ))}

            </div>

        </section>

    );
}

export default StoryJourney;