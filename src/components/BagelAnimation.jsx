import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/BagelAnimation.css';

gsap.registerPlugin(ScrollTrigger);

const imagePath = `${import.meta.env.BASE_URL}images/`;

/* ========================================
   NATURAL PARTICLE GENERATOR
======================================== */

function createParticles(type, count, minSize, maxSize) {

    return Array.from({ length: count }, (_, i) => ({

        id: `${type}-${i}`,

        type,

        image: `${type}-${Math.floor(Math.random() * 3) + 1}.webp`,

        x: (Math.random() - 0.5) * 80,

        drift: (Math.random() - 0.5) * 30,

        rotation: Math.random() * 360,

        rotationAmount: (Math.random() - 0.5) * 240,

        size: minSize + Math.random() * (maxSize - minSize),

        delay: Math.random() * 0.7,

        startHeight: 0.40 + Math.random() * 0.25,

        fallDuration: 0.55 + Math.random() * 0.25,

        landingHeight: 0.16 + Math.random() * 0.10,

    }));
}

/* ========================================
   TOPPING PARTICLES
======================================== */

const sesameParticles = createParticles('sesame', 40, 7, 10);

const poppyParticles = createParticles('poppy', 55, 3, 4.5);

const garlicParticles = createParticles('garlic', 25, 7, 11);

const onionParticles = createParticles('onion', 25, 8, 12);

const saltParticles = createParticles('salt', 30, 3, 5);

const allParticles = [
    ...sesameParticles,
    ...poppyParticles,
    ...garlicParticles,
    ...onionParticles,
    ...saltParticles,
];

/* ========================================
   FINAL SEED POP PARTICLES
======================================== */

const popParticles = Array.from(
    { length: 24 },
    (_, i) => {

        const types = [
            'sesame',
            'poppy',
            'garlic',
            'onion',
        ];

        const type = types[i % types.length];

        return {

            id: `pop-${i}`,

            image:
                `${type}-${Math.floor(Math.random() * 3) + 1}.webp`,

            // Equal distribution on both sides
            direction: i % 2 === 0 ? -1 : 1,

            startX: 0.10 + Math.random() * 0.18,

            startY: -0.18 + Math.random() * 0.08,

            height: 90 + Math.random() * 80,

            spread: 30 + Math.random() * 65,

            rotation: Math.random() * 360,

            rotationAmount:
                180 + Math.random() * 360,

            size: type === 'poppy'
                ? 4 + Math.random() * 3
                : 8 + Math.random() * 5,

            delay: Math.random() * 0.15,

            duration: 0.85 + Math.random() * 0.35,

        };

    }
);

/* ========================================
   BAGEL ANIMATION COMPONENT
======================================== */

function BagelAnimation() {

    const containerRef = useRef(null);

    const plainBagelRef = useRef(null);
    const sesameBagelRef = useRef(null);
    const poppyBagelRef = useRef(null);
    const everythingBagelRef = useRef(null);

    const finalBagelRef = useRef(null);
    const plateRef = useRef(null);

    const bagelStackRef = useRef(null);
    const bagelPositionRef = useRef(null);

    const particleRefs = useRef({});
    const popParticleRefs = useRef({});

    useLayoutEffect(() => {

        const container = containerRef.current;

        if (!container) return;

        const home = container.closest('.home');

        const sections = home?.querySelectorAll('.home-section');

        if (!sections || sections.length < 5) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        const ctx = gsap.context(() => {

            /* ========================================
               INITIAL IMAGE STATES
            ======================================== */

            gsap.set([
                sesameBagelRef.current,
                poppyBagelRef.current,
                everythingBagelRef.current,
            ], {
                opacity: 0,
            });

            gsap.set([
                plainBagelRef.current,
                plateRef.current,
                bagelStackRef.current,
            ], {
                opacity: 1,
            });

            gsap.set(finalBagelRef.current, {
                autoAlpha: 0,
            });

            gsap.set(bagelStackRef.current, {
                scaleX: 1,
                scaleY: 1,
                y: 0,
                transformOrigin: 'center center',
            });

            gsap.set(bagelPositionRef.current, {
                scale: 1,
                transformOrigin: 'center center',
            });

            /* ========================================
    HERO — INITIAL BAGEL POSITION
 ======================================== */

            const getHeroOffset = () => {

                const offset = getComputedStyle(home)
                    .getPropertyValue('--hero-bagel-offset')
                    .trim();

                if (offset.endsWith('vw')) {

                    return window.innerWidth *
                        parseFloat(offset) / 100;

                }

                return parseFloat(offset) || 0;

            };

            /* ========================================
               HERO — VERTICAL BAGEL POSITION
            ======================================== */

            const getHeroVerticalOffset = () => {

                const offset = getComputedStyle(home)
                    .getPropertyValue('--hero-bagel-y')
                    .trim();

                if (offset.endsWith('vh')) {

                    const stickyHeight =
                        container.querySelector('.bagel-sticky')
                            .clientHeight;

                    return stickyHeight *
                        parseFloat(offset) / 100;

                }

                if (offset.endsWith('vw')) {

                    return window.innerWidth *
                        parseFloat(offset) / 100;

                }

                return parseFloat(offset) || 0;

            };

            /* INITIAL BAGEL POSITION */

            gsap.set(bagelPositionRef.current, {

                x: getHeroOffset(),

                y: getHeroVerticalOffset(),

            });

            /* ========================================
               HERO — TRANSITION TO CENTRE
            ======================================== */

            gsap.fromTo(
                bagelPositionRef.current,
                {
                    x: getHeroOffset,

                    y: getHeroVerticalOffset,
                },
                {
                    x: 0,

                    y: 0,

                    ease: 'none',

                    immediateRender: true,

                    scrollTrigger: {

                        trigger: sections[0],

                        start: 'top top',

                        end: 'bottom 85%',

                        scrub: true,

                        invalidateOnRefresh: true,

                    },
                }
            );
            /* ========================================
               INITIAL BAGEL SHADOW
            ======================================== */

            gsap.set(everythingBagelRef.current, {

                filter:
                    'drop-shadow(0px 0px 0px rgba(55, 35, 15, 0)) ' +
                    'drop-shadow(0px 0px 0px rgba(55, 35, 15, 0))',

            });

            /* ========================================
               NATURAL FALLING PARTICLE ANIMATION
            ======================================== */

            function animateParticles(timeline, particles) {

                particles.forEach((particle) => {

                    const element =
                        particleRefs.current[particle.id];

                    if (!element) return;

                    const getHorizontalPosition = () => {

                        return particle.x *
                            bagelStackRef.current.clientWidth / 160;

                    };

                    const getLandingPosition = () => {

                        return -bagelStackRef.current.clientHeight *
                            particle.landingHeight;

                    };

                    /* Natural falling movement */

                    timeline.fromTo(
                        element,
                        {
                            xPercent: -50,
                            yPercent: -50,

                            x: getHorizontalPosition,

                            y: () =>
                                -window.innerHeight *
                                particle.startHeight,

                            rotation: particle.rotation,

                            opacity: 0,
                        },
                        {
                            x: () =>
                                getHorizontalPosition() +
                                particle.drift,

                            y: getLandingPosition,

                            rotation:
                                particle.rotation +
                                particle.rotationAmount,

                            duration: particle.fallDuration,

                            ease: 'power1.in',
                        },
                        particle.delay
                    );

                    /* Quickly reveal the falling particle */

                    timeline.fromTo(
                        element,
                        {
                            opacity: 0,
                        },
                        {
                            opacity: 1,

                            duration: 0.12,

                            ease: 'power1.out',
                        },
                        particle.delay
                    );

                    /* Disappear after contact */

                    timeline.to(
                        element,
                        {
                            opacity: 0,

                            duration: 0.08,

                            ease: 'none',
                        },
                        particle.delay + particle.fallDuration
                    );

                });

            }

            /* ========================================
               REUSABLE TOPPING STAGE ANIMATION
            ======================================== */

            function animateToppings(
                particles,
                section,
                previousBagel,
                nextBagel,
                start = 'top 50%',
                end = 'bottom 50%'
            ) {

                const timeline = gsap.timeline({

                    scrollTrigger: {
                        trigger: section,

                        start,

                        end,

                        scrub: true,

                        invalidateOnRefresh: true,
                    },

                });

                /* Falling ingredients */

                animateParticles(timeline, particles);

                /* Reveal the next bagel stage */

                timeline.to(
                    nextBagel,
                    {
                        opacity: 1,

                        duration: 0.65,

                        ease: 'none',
                    },
                    0.65
                );

                /* Hide the previous bagel stage */

                timeline.to(
                    previousBagel,
                    {
                        opacity: 0,

                        duration: 0.2,

                        ease: 'none',
                    },
                    1.3
                );

            }

            /* ========================================
               SECTION 2 — SESAME
            ======================================== */

            animateToppings(
                sesameParticles,
                sections[1],
                plainBagelRef.current,
                sesameBagelRef.current
            );

            /* ========================================
               SECTION 3 — POPPY
            ======================================== */

            animateToppings(
                poppyParticles,
                sections[2],
                sesameBagelRef.current,
                poppyBagelRef.current
            );

            /* ========================================
               SECTION 4 — GARLIC & ONION
               ======================================== */

            animateToppings(
                [...garlicParticles, ...onionParticles],
                sections[3],
                poppyBagelRef.current,
                everythingBagelRef.current
            );

            /* ========================================
               SECTION 5 — FALLING SEA SALT
            ======================================== */

            const saltTimeline = gsap.timeline({

                scrollTrigger: {
                    trigger: sections[4],

                    start: 'top 50%',
                    end: 'bottom 145%',

                    scrub: true,

                    invalidateOnRefresh: true,
                },

            });

            animateParticles(
                saltTimeline,
                saltParticles
            );

            /* ========================================
               FINAL SEED POP — INITIAL STATES
            ======================================== */

            const popElements = Object.values(
                popParticleRefs.current
            ).filter(Boolean);

            gsap.set(popElements, {
                opacity: 0,
                xPercent: -50,
                yPercent: -50,
                transformOrigin: 'center center',
            });

            /* ========================================
               FINAL SEED POP TIMELINE
               ======================================== */

            const popTimeline = gsap.timeline({
                paused: true,
            });

            let hasPopped = false;

            popParticles.forEach((particle) => {

                const element =
                    popParticleRefs.current[particle.id];

                if (!element) return;

                const motion = {
                    progress: 0,
                };

                /* ========================================
                   CALCULATE CURVED PARTICLE PATH
                ======================================== */

                function renderParticle() {

                    const progress = motion.progress;

                    const stack = bagelStackRef.current;

                    const width = stack.clientWidth;
                    const height = stack.clientHeight;

                    const scaleX = Math.abs(
                        Number(gsap.getProperty(stack, 'scaleX'))
                    ) || 1;

                    const scaleY = Math.abs(
                        Number(gsap.getProperty(stack, 'scaleY'))
                    ) || 1;

                    const direction = particle.direction;

                    /* Starting point on bagel surface */

                    const startX =
                        direction * width * particle.startX;

                    const startY =
                        height * particle.startY;

                    /* End point outside the bagel */

                    const endX =
                        direction * (
                            width * 0.52 +
                            particle.spread / scaleX
                        );

                    const endY = height * 0.30;

                    /* Control points for the curved arc */

                    const controlX1 =
                        startX +
                        direction * 15 / scaleX;

                    const controlY1 =
                        startY -
                        particle.height * 1.4 / scaleY;

                    const controlX2 =
                        endX +
                        direction * 20 / scaleX;

                    const controlY2 =
                        startY -
                        particle.height / scaleY;

                    /* Cubic Bezier curve */

                    const inverse = 1 - progress;

                    const x =
                        inverse ** 3 * startX +
                        3 * inverse ** 2 * progress * controlX1 +
                        3 * inverse * progress ** 2 * controlX2 +
                        progress ** 3 * endX;

                    const y =
                        inverse ** 3 * startY +
                        3 * inverse ** 2 * progress * controlY1 +
                        3 * inverse * progress ** 2 * controlY2 +
                        progress ** 3 * endY;

                    /* Keep seeds visible until they fall */

                    const opacity = Math.max(
                        0,
                        Math.min(
                            1,
                            progress / 0.04,
                            (1 - progress) / 0.08
                        )
                    );

                    /* Apply position and rotation */

                    gsap.set(element, {

                        xPercent: -50,
                        yPercent: -50,

                        x,
                        y,

                        rotation:
                            particle.rotation +
                            direction *
                            particle.rotationAmount *
                            progress,

                        scaleX: 1 / scaleX,

                        scaleY: 1 / scaleY,

                        opacity,

                    });

                }

                /* ========================================
                   WAIT AFTER THE BAGEL SETTLES
                ======================================== */

                const startTime =
                    0.2 + particle.delay;

                /* ========================================
                   ANIMATE ALONG THE CURVED PATH
                ======================================== */

                popTimeline.fromTo(
                    motion,
                    {
                        progress: 0,
                    },
                    {
                        progress: 1,

                        duration: particle.duration,

                        ease: 'none',

                        immediateRender: false,

                        onUpdate: renderParticle,
                    },
                    startTime
                );

            });

            /* ========================================
               TRIGGER THE DELAYED SEED POP
            ======================================== */

            function triggerSeedPop() {

                if (hasPopped || reducedMotion) return;

                hasPopped = true;

                popTimeline
                    .invalidate()
                    .restart();

            }

            /* ========================================
               RESET WHEN SCROLLING UPWARDS
            ======================================== */

            function resetSeedPop() {

                if (!hasPopped) return;

                hasPopped = false;

                popTimeline.pause(0);

                gsap.set(popElements, {
                    opacity: 0,
                });

            }

            /* ========================================
               FINAL BAGEL LANDING
            ======================================== */

            const landingTimeline = gsap.timeline({

                /* Trigger after the landing animation
                   itself reaches completion */

                onComplete: triggerSeedPop,

                scrollTrigger: {
                    trigger: sections[4],

                    start: 'bottom 145%',

                    end: 'bottom bottom',

                    scrub: true,

                    invalidateOnRefresh: true,

                    onUpdate: (self) => {

                        /* Allow the animation to replay
                           after scrolling back upwards */

                        if (
                            self.progress < 0.99 &&
                            hasPopped
                        ) {

                            resetSeedPop();

                        }

                    },

                },

            });


            landingTimeline.to(
                bagelStackRef.current,
                {

                    scaleX: () =>
                        (finalBagelRef.current.clientWidth * 0.485) /
                        (bagelStackRef.current.clientWidth * 0.94),

                    scaleY: () =>
                        (finalBagelRef.current.clientWidth * 0.38) /
                        (bagelStackRef.current.clientHeight * 0.82),

                    y: () => {

                        const finalImage =
                            finalBagelRef.current;

                        const isMobile = window.matchMedia(
                            '(max-width: 768px)'
                        ).matches;

                        const stickyHeight =
                            container.querySelector('.bagel-sticky')
                                .clientHeight;

                        const finalCenter = isMobile
                            ? finalImage.offsetTop
                            : finalImage.offsetTop +
                            finalImage.offsetHeight * 0.45;

                        const stickyCenter =
                            container.clientHeight -
                            stickyHeight / 2;

                        return finalCenter -
                            stickyCenter +
                            (isMobile ? 0 : 12);

                    },

                    duration: 1,

                    ease: 'none',

                },
                0
            );


            /* ========================================
               NATURAL SILHOUETTE SHADOW
            ======================================== */

            landingTimeline.fromTo(
                everythingBagelRef.current,
                {
                    filter:
                        'drop-shadow(0px 0px 0px rgba(55, 35, 15, 0)) ' +
                        'drop-shadow(0px 0px 0px rgba(55, 35, 15, 0))',
                },
                {
                    filter:
                        'drop-shadow(2px 3px 2px rgba(55, 35, 15, 0.45)) ' +
                        'drop-shadow(7px 5px 9px rgba(55, 35, 15, 0.28))',

                    duration: 1,

                    ease: 'power2.in',
                },
                0
            );

        }, container);

        /* ========================================
           REFRESH AFTER IMAGE LOADING
        ======================================== */

        const images = Array.from(
            container.querySelectorAll('img')
        );

        const refreshPositions = () => {

            ScrollTrigger.refresh();

        };

        images.forEach((image) => {

            if (!image.complete) {

                image.addEventListener(
                    'load',
                    refreshPositions
                );

            }

        });

        ScrollTrigger.refresh();

        /* ========================================
           CLEANUP
        ======================================== */

        return () => {

            images.forEach((image) => {

                image.removeEventListener(
                    'load',
                    refreshPositions
                );

            });

            ctx.revert();

        };

    }, []);

    /* ========================================
       COMPONENT MARKUP
    ======================================== */

    return (

        <div
            className="bagel-animation"
            ref={containerRef}
        >

            {/* ========================================
                STICKY BAGEL TRACK
            ======================================== */}

            <div className="bagel-track">

                <div className="bagel-sticky">

                    {/* POSITION AND SIZE WRAPPER */}

                    <div
                        className="bagel-position"
                        ref={bagelPositionRef}
                    >

                        <div
                            className="bagel-stack"
                            ref={bagelStackRef}
                        >

                            {/* Plain bagel */}

                            <img
                                ref={plainBagelRef}
                                className="bagel-stage plain-bagel"
                                src={`${imagePath}bagels/bagel-plain.webp`}
                                alt="Plain bagel"
                            />

                            {/* Sesame bagel */}

                            <img
                                ref={sesameBagelRef}
                                className="bagel-stage sesame-bagel"
                                src={`${imagePath}bagels/bagel-sesame.webp`}
                                alt="Sesame bagel"
                            />

                            {/* Sesame and poppy bagel */}

                            <img
                                ref={poppyBagelRef}
                                className="bagel-stage poppy-bagel"
                                src={`${imagePath}bagels/bagel-sesame-poppy.webp`}
                                alt="Sesame and poppy bagel"
                            />

                            {/* Everything bagel */}

                            <img
                                ref={everythingBagelRef}
                                className="bagel-stage everything-bagel"
                                src={`${imagePath}bagels/bagel-everything.webp`}
                                alt="Everything bagel"
                            />

                            {/* ========================================
                                FALLING TOPPING PARTICLES
                            ======================================== */}

                            <div className="topping-particles">

                                {allParticles.map((particle) => (

                                    <img
                                        key={particle.id}

                                        ref={(element) => {

                                            particleRefs.current[particle.id] =
                                                element;

                                        }}

                                        className="topping-particle"

                                        src={`${imagePath}toppings/${particle.image}`}

                                        style={{
                                            width: `${particle.size}px`,
                                        }}

                                        alt=""

                                        aria-hidden="true"
                                    />

                                ))}

                            </div>

                            {/* ========================================
                                FINAL SEED POP PARTICLES
                            ======================================== */}

                            <div
                                className="pop-particles"
                                aria-hidden="true"
                            >

                                {popParticles.map((particle) => (

                                    <img
                                        key={particle.id}

                                        ref={(element) => {

                                            popParticleRefs.current[particle.id] =
                                                element;

                                        }}

                                        className="pop-particle"

                                        src={`${imagePath}toppings/${particle.image}`}

                                        style={{
                                            width: `${particle.size}px`,
                                        }}

                                        alt=""

                                        aria-hidden="true"
                                    />

                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ========================================
                EMPTY CERAMIC PLATE
            ======================================== */}

            <img
                ref={plateRef}
                className="bagel-plate"
                src={`${imagePath}props/empty-plate.webp`}
                alt="Empty ceramic plate"
            />

            {/* ========================================
                HIDDEN LANDING REFERENCE
            ======================================== */}

            <img
                ref={finalBagelRef}
                className="final-bagel"
                src={`${imagePath}bagels/bagel-on-plate.webp`}
                alt=""
                aria-hidden="true"
            />

        </div>

    );

}

export default BagelAnimation;