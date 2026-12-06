import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';

import FailedBatchCharacter from './FailedBatchCharacter';
import FailedBatchCounter from './FailedBatchCounter';

import '../styles/KitchenIllustration.css';

function KitchenIllustration({ failedBatch = false }) {

    const svgRef = useRef(null);

    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

    const paint = (name) => `url(#${uid}-${name})`;

    // ========================================
    // ANIMATIONS
    // ========================================

    useLayoutEffect(() => {

        const svg = svgRef.current;

        if (!svg) return;

        const mm = gsap.matchMedia();

        mm.add(
            '(prefers-reduced-motion: no-preference)',
            () => {

                const select = gsap.utils.selector(svg);

                // ========================================
                // SHARED BACKGROUND ANIMATIONS
                // ========================================

                gsap.to(select('.kitchen-hanging-plant'), {
                    rotation: 3,
                    transformOrigin: '50% 0%',
                    duration: 3.5,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                gsap.to(select('.kitchen-night-star'), {
                    opacity: 0.25,
                    duration: 2,
                    repeat: -1,
                    yoyo: true,
                    stagger: 0.4,
                    ease: 'sine.inOut',
                });

                // ========================================
                // SCENE THREE — FAILED BATCH
                // ========================================

                if (failedBatch) {

                    const head = select('.failed-batch-head');

                    const bagelArm = select(
                        '.failed-batch-bagel-arm'
                    );

                    const foreheadArm = select(
                        '.failed-batch-forehead-arm'
                    );

                    const eyebrows = select(
                        '.failed-batch-eyebrows'
                    );

                    const eyes = select(
                        '.failed-batch-eye'
                    );

                    const pupils = select(
                        '.failed-batch-pupil'
                    );

                    // TRANSFORM ORIGINS

                    gsap.set(head, {
                        svgOrigin: '480 240',
                    });

                    gsap.set(bagelArm, {
                        svgOrigin: '320 415',
                    });

                    gsap.set(foreheadArm, {
                        svgOrigin: '650 415',
                    });

                    // INSPECTING THE HARD BAGEL

                    const inspection = gsap.timeline({
                        repeat: -1,
                        repeatDelay: 0.8,
                        defaults: {
                            ease: 'sine.inOut',
                        },
                    });

                    inspection

                        .to(bagelArm, {
                            rotation: -5,
                            duration: 1.1,
                        }, 0)

                        .to(head, {
                            rotation: -1.5,
                            duration: 1.1,
                        }, 0)

                        .to(eyebrows, {
                            y: -3,
                            duration: 0.7,
                        }, 0.2)

                        .to(bagelArm, {
                            rotation: 3,
                            duration: 1.2,
                        }, 1.3)

                        .to(head, {
                            rotation: 0.5,
                            duration: 1.2,
                        }, 1.3)

                        .to(eyebrows, {
                            y: 0,
                            duration: 1,
                        }, 1.3)

                        .to(bagelArm, {
                            rotation: 0,
                            duration: 0.8,
                        }, 2.5)

                        .to(head, {
                            rotation: 0,
                            duration: 0.8,
                        }, 2.5);

                    // NATURAL BLINKING

                    gsap.timeline({
                        repeat: -1,
                        repeatDelay: 3.5,
                        delay: 1.2,
                    })

                        .to(eyes, {
                            scaleY: 0.06,
                            transformOrigin: '50% 50%',
                            duration: 0.1,
                            ease: 'power2.in',
                        })

                        .to(eyes, {
                            scaleY: 1,
                            duration: 0.15,
                            ease: 'power2.out',
                        });

                    // EYES INSPECTING THE BAGEL

                    gsap.to(pupils, {
                        x: -1.5,
                        y: 1,
                        duration: 1.8,
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                    });

                    // SUBTLE FOREHEAD HAND MOVEMENT

                    gsap.to(foreheadArm, {
                        rotation: 0.3,
                        duration: 2.4,
                        repeat: -1,
                        yoyo: true,
                        ease: 'sine.inOut',
                    });

                    // Prevent Scene Two animations
                    // from running in Scene Three.

                    return;
                }

                // ========================================
                // SCENE TWO — KNEADING DOUGH
                // ========================================

                const head = select('.kitchen-head');

                const leftArm = select('.kitchen-left-arm');

                const rightArm = select('.kitchen-right-arm');

                const dough = select('.kitchen-dough');

                const flour = select('.kitchen-flour-particle');

                // TRANSFORM ORIGINS

                gsap.set(head, {
                    svgOrigin: '480 240',
                });

                gsap.set(leftArm, {
                    svgOrigin: '335 356',
                });

                gsap.set(rightArm, {
                    svgOrigin: '625 356',
                });

                gsap.set(dough, {
                    svgOrigin: '480 465',
                });

                // ========================================
                // SYNCHRONISED DOUGH SHAPING
                // ========================================

                const kneading = gsap.timeline({
                    repeat: -1,
                    repeatDelay: 0.25,
                    defaults: {
                        ease: 'sine.inOut',
                    },
                });

                kneading

                    .to(leftArm, {
                        rotation: 3,
                        duration: 0.8,
                    }, 0)

                    .to(rightArm, {
                        rotation: -3,
                        duration: 0.8,
                    }, 0)

                    .to(dough, {
                        scaleX: 1.08,
                        scaleY: 0.85,
                        duration: 0.65,
                    }, 0.15)

                    .to(head, {
                        y: 3,
                        rotation: 1,
                        duration: 0.8,
                    }, 0)

                    // RELEASE THE DOUGH

                    .to([...leftArm, ...rightArm], {
                        rotation: 0,
                        duration: 0.9,
                    }, 0.9)

                    .to(dough, {
                        scaleX: 1,
                        scaleY: 1,
                        duration: 0.9,
                    }, 0.9)

                    .to(head, {
                        y: 0,
                        rotation: -1,
                        duration: 0.9,
                    }, 0.9);

                // ========================================
                // FLOUR PARTICLES
                // ========================================

                gsap.set(flour, {
                    opacity: 0,
                });

                kneading

                    .fromTo(
                        flour,
                        {
                            x: 0,
                            y: 0,
                            opacity: 0,
                            scale: 0.7,
                        },
                        {
                            x: (index) =>
                                index % 2 === 0 ? -12 : 12,

                            y: -15,
                            opacity: 0.8,
                            scale: 1,
                            duration: 0.3,
                            stagger: 0.025,
                            ease: 'power1.out',
                        },
                        0.55
                    )

                    .to(flour, {
                        y: -35,
                        opacity: 0,
                        scale: 0.4,
                        duration: 0.75,
                        stagger: 0.025,
                        ease: 'power1.out',
                    }, 0.95);

                // ========================================
                // NATURAL BLINKING
                // ========================================

                gsap.timeline({
                    repeat: -1,
                    repeatDelay: 3.8,
                    delay: 1.4,
                })

                    .to(select('.kitchen-eye'), {
                        scaleY: 0.06,
                        transformOrigin: '50% 50%',
                        duration: 0.1,
                        ease: 'power2.in',
                    })

                    .to(select('.kitchen-eye'), {
                        scaleY: 1,
                        duration: 0.14,
                        ease: 'power2.out',
                    });

                // LOOKING AT THE DOUGH

                gsap.to(select('.kitchen-pupil'), {
                    y: 2,
                    duration: 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // GENTLE EYEBROW MOVEMENT

                gsap.to(select('.kitchen-eyebrows'), {
                    y: -2,
                    duration: 2.5,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

            }
        );

        return () => mm.revert();

    }, [failedBatch]);

    // ========================================
    // SVG ILLUSTRATION
    // ========================================

    return (

        <svg
            ref={svgRef}
            className="kitchen-illustration"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={
                failedBatch
                    ? 'A disappointed baker inspecting her first batch of rock-hard bagels'
                    : 'An animated baker happily shaping homemade bagels in her kitchen'
            }
        >

            {/* ========================================
                GRADIENT DEFINITIONS
            ======================================== */}

            <defs>

                {/* WALL */}

                <linearGradient
                    id={`${uid}-wall`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#E8C69C" />
                    <stop offset="100%" stopColor="#C69B72" />
                </linearGradient>

                {/* SKIN */}

                <linearGradient
                    id={`${uid}-skin`}
                    x1="0%"
                    y1="0%"
                    x2="80%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#E6B17E" />
                    <stop offset="100%" stopColor="#C48758" />
                </linearGradient>

                {/* SWEATER */}

                <linearGradient
                    id={`${uid}-shirt`}
                    x1="0%"
                    y1="0%"
                    x2="50%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#FFF4DF" />
                    <stop offset="100%" stopColor="#DFC49E" />
                </linearGradient>

                {/* HAIR */}

                <radialGradient id={`${uid}-hair`}>
                    <stop offset="0%" stopColor="#654331" />
                    <stop offset="100%" stopColor="#35231E" />
                </radialGradient>

                {/* SKY */}

                <linearGradient
                    id={`${uid}-sky`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#203044" />
                    <stop offset="100%" stopColor="#40576A" />
                </linearGradient>

                {/* APRON */}

                <linearGradient
                    id={`${uid}-apron`}
                    x1="0%"
                    y1="0%"
                    x2="70%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#526478" />
                    <stop offset="100%" stopColor="#263747" />
                </linearGradient>

                {/* RAW DOUGH */}

                <radialGradient
                    id={`${uid}-dough`}
                    cx="35%"
                    cy="25%"
                    r="85%"
                >
                    <stop offset="0%" stopColor="#FFF1C9" />
                    <stop offset="65%" stopColor="#EBD09D" />
                    <stop offset="100%" stopColor="#DCB47A" />
                </radialGradient>

                {/* BAKED BAGEL */}

                <radialGradient
                    id={`${uid}-baked-bagel`}
                    cx="35%"
                    cy="25%"
                    r="85%"
                >
                    <stop offset="0%" stopColor="#E7AD61" />
                    <stop offset="60%" stopColor="#BA7435" />
                    <stop offset="100%" stopColor="#79401F" />
                </radialGradient>

                {/* COUNTER */}

                <linearGradient
                    id={`${uid}-counter`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#C99660" />
                    <stop offset="100%" stopColor="#A96E42" />
                </linearGradient>

                {/* APRON CLIPPING */}

                <clipPath id={`${uid}-apron-clip`}>

                    <path
                        d="M390 327
                           Q480 350 570 327
                           L606 448
                           H354 Z"
                    />

                </clipPath>

            </defs>

            {/* ========================================
                ROOM BACKGROUND
            ======================================== */}

            <rect
                width="960"
                height="540"
                fill={paint('wall')}
            />

            {/* ========================================
                WINDOW
            ======================================== */}

            <g className="kitchen-window">

                <rect
                    x="186"
                    y="-12"
                    width="588"
                    height="375"
                    rx="6"
                    fill="#56392B"
                />

                <rect
                    x="204"
                    y="0"
                    width="552"
                    height="342"
                    fill={paint('sky')}
                />

                {/* MOON */}

                <circle
                    cx="344"
                    cy="64"
                    r="23"
                    fill="#F8E9B4"
                />

                {/* NIGHT STARS */}

                {[
                    [240, 43],
                    [294, 95],
                    [414, 28],
                    [615, 42],
                    [691, 79],
                    [723, 31],
                    [650, 142],
                ].map(([x, y], index) => (

                    <circle
                        key={index}
                        className="kitchen-night-star"
                        cx={x}
                        cy={y}
                        r="2"
                        fill="#FFF1D4"
                    />

                ))}

                {/* OUTSIDE TREES */}

                <path
                    d="M204 290
                       Q250 218 286 285
                       Q337 198 385 295
                       L385 342
                       H204 Z"
                    fill="#344C50"
                />

                <path
                    d="M578 310
                       Q628 200 670 275
                       Q718 199 756 260
                       V342 H578 Z"
                    fill="#344C50"
                />

                {/* WINDOW FRAME */}

                <path
                    d="M385 0 V350
                       M575 0 V350
                       M200 119 H760
                       M200 236 H760"
                    fill="none"
                    stroke="#56392B"
                    strokeWidth="10"
                />

                <rect
                    x="177"
                    y="345"
                    width="606"
                    height="18"
                    rx="4"
                    fill="#805536"
                />

            </g>

            {/* ========================================
                LEFT KITCHEN SHELVES
            ======================================== */}

            <g>

                <rect
                    width="169"
                    height="405"
                    fill="#805536"
                />

                {[18, 139, 264].map((y) => (

                    <rect
                        key={y}
                        x="9"
                        y={y}
                        width="150"
                        height="112"
                        fill="#BD946A"
                    />

                ))}

                {/* INGREDIENT JARS */}

                {[
                    [18, 65, 45, 65, '#EAD6B3'],
                    [76, 80, 35, 50, '#C3A279'],
                    [119, 71, 31, 59, '#E8CF9E'],
                    [18, 176, 55, 75, '#D4B38B'],
                    [20, 292, 49, 84, '#C89D64'],
                ].map(([x, y, w, h, colour], index) => (

                    <g
                        key={index}
                        stroke="#674630"
                        strokeWidth="2.5"
                    >

                        <rect
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            rx="8"
                            fill={colour}
                        />

                        <rect
                            x={x - 1}
                            y={y - 8}
                            width={w + 2}
                            height="12"
                            rx="3"
                            fill="#B88B50"
                        />

                        <path
                            d={`M${x + 7} ${y + 15}
                                v${h - 30}`}
                            stroke="#FFF5DF"
                            strokeWidth="3"
                            opacity="0.4"
                            strokeLinecap="round"
                        />

                    </g>

                ))}

                {/* UTENSIL HOLDER */}

                <g
                    stroke="#674630"
                    strokeWidth="3"
                    strokeLinecap="round"
                >

                    {/* WOODEN SPOON */}

                    <path
                        d="M108 194 L96 145"
                        stroke="#8E5E39"
                        strokeWidth="6"
                    />

                    <ellipse
                        cx="94"
                        cy="139"
                        rx="11"
                        ry="21"
                        fill="#BB8753"
                        transform="rotate(-20 94 139)"
                    />

                    {/* WHISK */}

                    <path
                        d="M120 195 L132 151"
                        stroke="#9E7B55"
                        strokeWidth="5"
                    />

                    <ellipse
                        cx="136"
                        cy="133"
                        rx="10"
                        ry="23"
                        transform="rotate(15 136 133)"
                        fill="none"
                        stroke="#E7C99E"
                    />

                    <ellipse
                        cx="136"
                        cy="133"
                        rx="4"
                        ry="23"
                        transform="rotate(15 136 133)"
                        fill="none"
                        stroke="#E7C99E"
                        strokeWidth="2"
                    />

                    <rect
                        x="95"
                        y="193"
                        width="48"
                        height="56"
                        rx="8"
                        fill="#EDE1C8"
                    />

                </g>

            </g>

            {/* ========================================
                RIGHT KITCHEN SHELVES
            ======================================== */}

            <g>

                <rect
                    x="791"
                    width="169"
                    height="405"
                    fill="#805536"
                />

                {[18, 139, 264].map((y) => (

                    <rect
                        key={y}
                        x="801"
                        y={y}
                        width="150"
                        height="112"
                        fill="#BD946A"
                    />

                ))}

                {/* CABINET */}

                <rect
                    x="804"
                    y="26"
                    width="143"
                    height="100"
                    rx="3"
                    fill="#9C6B43"
                    stroke="#674630"
                    strokeWidth="3"
                />

                <path
                    d="M875 27 V124"
                    stroke="#674630"
                    strokeWidth="3"
                />

                <circle
                    cx="862"
                    cy="78"
                    r="4"
                    fill="#E0BD82"
                />

                <circle
                    cx="887"
                    cy="78"
                    r="4"
                    fill="#E0BD82"
                />

                {/* FLOUR JAR */}

                <rect
                    x="810"
                    y="187"
                    width="51"
                    height="62"
                    rx="8"
                    fill="#EEE0C7"
                    stroke="#674630"
                    strokeWidth="2.5"
                />

                <rect
                    x="809"
                    y="177"
                    width="53"
                    height="12"
                    rx="3"
                    fill="#AD8451"
                />

                {/* DECORATIVE LANTERN */}

                <rect
                    x="885"
                    y="190"
                    width="43"
                    height="59"
                    rx="10"
                    fill="#EDC66D"
                    stroke="#8F643C"
                    strokeWidth="3"
                />

                <path
                    d="M889 196 L924 243
                       M924 196 L889 243
                       M889 219 L910 247
                       M910 191 L927 214"
                    fill="none"
                    stroke="#A6793E"
                    strokeWidth="3"
                />

                {/* CUTTING BOARD */}

                <path
                    d="M821 389
                       V299
                       Q821 287 839 287
                       V272
                       Q849 262 859 272
                       V287
                       Q878 287 878 299
                       V389 Z"
                    fill="#C18A51"
                    stroke="#8C603B"
                    strokeWidth="3"
                />

                <circle
                    cx="849"
                    cy="275"
                    r="3"
                    fill="#805536"
                />

                {/* FLOWER VASE */}

                <path
                    d="M895 346
                       H931
                       L937 389
                       H889 Z"
                    fill="#F3E5CB"
                    stroke="#8C603B"
                    strokeWidth="2.5"
                />

                <path
                    d="M913 346 L904 314
                       M913 346 L925 305
                       M913 346 V296"
                    stroke="#71865C"
                    strokeWidth="3"
                    fill="none"
                />

                {[
                    [903, 311, 10],
                    [926, 305, 11],
                    [913, 294, 9],
                ].map(([x, y, r], index) => (

                    <g key={index}>

                        <circle
                            cx={x}
                            cy={y}
                            r={r}
                            fill="#FFF4DC"
                        />

                        <circle
                            cx={x}
                            cy={y}
                            r="3"
                            fill="#D6AE78"
                        />

                    </g>

                ))}

            </g>

            {/* ========================================
                HANGING PLANT
            ======================================== */}

            <g transform="translate(44 0)">

                <g className="kitchen-hanging-plant">

                    <path
                        d="M0 0 Q58 30 35 116"
                        fill="none"
                        stroke="#53673E"
                        strokeWidth="4"
                    />

                    {[
                        [20, 35, -35],
                        [47, 56, 32],
                        [26, 83, -28],
                        [35, 112, 0],
                    ].map(([cx, cy, angle], index) => (

                        <ellipse
                            key={index}
                            cx={cx}
                            cy={cy}
                            rx="13"
                            ry="23"
                            transform={`rotate(${angle} ${cx} ${cy})`}
                            fill={
                                index % 2
                                    ? '#82965C'
                                    : '#748B56'
                            }
                        />

                    ))}

                </g>

            </g>

            {/* ========================================
                BACK COUNTER
            ======================================== */}

            <rect
                y="359"
                width="960"
                height="60"
                fill="#9E6B44"
            />

            <path
                d="M0 368 H960"
                stroke="#805536"
                strokeWidth="6"
            />

            {/* ========================================
                CONDITIONAL CHARACTER
            ======================================== */}

            {failedBatch ? (

                /* SCENE THREE — DISAPPOINTED CHARACTER */

                <FailedBatchCharacter paint={paint} />

            ) : (

                /* SCENE TWO — HAPPY CHARACTER */

                <g
                    stroke="#654330"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                >

                    {/* SWEATER */}

                    <path
                        d="M410 239
                           Q338 240 328 306
                           L300 419
                           Q305 449 365 448
                           H650
                           Q694 443 676 389
                           L637 291
                           Q621 240 550 239 Z"
                        fill={paint('shirt')}
                    />

                    {/* NECK */}

                    <path
                        d="M442 209
                           L438 251
                           Q480 290 524 249
                           L520 207 Z"
                        fill={paint('skin')}
                    />

                    {/* SWEATER COLLAR */}

                    <path
                        d="M430 250 Q480 303 535 250"
                        fill="none"
                        stroke="#C5A581"
                        strokeWidth="12"
                    />

                    {/* APRON STRAPS */}

                    <path
                        d="M420 245 L390 331
                           M540 245 L570 331"
                        stroke="#334658"
                        strokeWidth="17"
                        fill="none"
                    />

                    {/* APRON BODY */}

                    <path
                        d="M390 327
                           Q480 350 570 327
                           L606 448
                           H354 Z"
                        fill={paint('apron')}
                        stroke="#263747"
                    />

                    {/* APRON STRIPES */}

                    <g
                        clipPath={paint('apron-clip')}
                        stroke="#E6D9C4"
                        strokeWidth="3"
                        fill="none"
                    >

                        <path
                            d="M408 337 L389 448
                               M440 343 L430 448
                               M480 345 V448
                               M520 343 L530 448
                               M552 337 L571 448"
                        />

                    </g>

                    {/* ========================================
                        CHARACTER HEAD
                    ======================================== */}

                    <g className="kitchen-head">

                        {/* BACK HAIR */}

                        <g
                            fill={paint('hair')}
                            stroke="#35231E"
                        >

                            <path
                                d="M389 208
                                   Q357 189 369 149
                                   Q349 120 375 98
                                   Q367 62 403 55
                                   Q416 24 451 36
                                   Q480 15 509 34
                                   Q546 23 564 55
                                   Q601 62 591 97
                                   Q621 121 599 151
                                   Q619 190 588 210
                                   Q595 250 557 257
                                   L410 250 Z"
                            />

                            <path
                                d="M561 180
                                   Q610 184 603 226
                                   Q620 256 585 275
                                   Q551 279 543 243 Z"
                            />

                        </g>

                        {/* EAR */}

                        <ellipse
                            cx="568"
                            cy="163"
                            rx="18"
                            ry="25"
                            fill={paint('skin')}
                        />

                        <path
                            d="M568 153 Q581 161 569 174"
                            fill="none"
                            stroke="#AE734D"
                            strokeWidth="3"
                        />

                        {/* FACE */}

                        <path
                            d="M393 117
                               Q395 72 475 65
                               Q557 67 566 128
                               L558 184
                               Q545 237 481 247
                               Q421 244 400 194 Z"
                            fill={paint('skin')}
                        />

                        {/* FRONT HAIR */}

                        <path
                            d="M390 128
                               Q375 72 421 52
                               Q456 35 483 59
                               Q526 35 554 66
                               Q586 91 565 137
                               Q550 114 533 102
                               Q499 91 483 67
                               Q458 96 425 101
                               Q406 110 390 128 Z"
                            fill={paint('hair')}
                            stroke="#35231E"
                        />

                        {/* CURL DETAILS */}

                        <path
                            d="M399 90 Q419 59 456 64
                               M514 62 Q547 69 557 99
                               M381 145 Q365 169 390 186
                               M582 202 Q601 222 579 237"
                            stroke="#926C4D"
                            strokeWidth="3"
                            fill="none"
                        />

                        {/* EYEBROWS */}

                        <g className="kitchen-eyebrows">

                            <path
                                d="M415 130 Q432 119 449 129
                                   M494 129 Q512 117 531 129"
                                stroke="#493024"
                                strokeWidth="5"
                                fill="none"
                            />

                        </g>

                        {/* EYES */}

                        {[434, 514].map((x, index) => (

                            <g
                                className="kitchen-eye"
                                key={index}
                            >

                                <ellipse
                                    cx={x}
                                    cy="151"
                                    rx="19"
                                    ry="22"
                                    fill="#FFF9EF"
                                    stroke="#654330"
                                    strokeWidth="2.5"
                                />

                                <g
                                    className="kitchen-pupil"
                                    stroke="none"
                                >

                                    <circle
                                        cx={
                                            index === 0
                                                ? x + 2
                                                : x - 2
                                        }
                                        cy="157"
                                        r="12"
                                        fill="#35231E"
                                    />

                                    <circle
                                        cx={
                                            index === 0
                                                ? x - 2
                                                : x - 6
                                        }
                                        cy="152"
                                        r="4"
                                        fill="#FFFFFF"
                                    />

                                </g>

                            </g>

                        ))}

                        {/* NOSE */}

                        <path
                            d="M473 151
                               Q465 174 472 178
                               L481 177"
                            fill="none"
                            stroke="#A76C48"
                            strokeWidth="3"
                        />

                        {/* CHEEKS */}

                        <ellipse
                            cx="420"
                            cy="185"
                            rx="17"
                            ry="8"
                            fill="#D68E77"
                            opacity="0.6"
                            stroke="none"
                        />

                        <ellipse
                            cx="535"
                            cy="185"
                            rx="17"
                            ry="8"
                            fill="#D68E77"
                            opacity="0.6"
                            stroke="none"
                        />

                        {/* HAPPY SMILE */}

                        <path
                            d="M449 199
                               Q478 217 506 196
                               Q495 225 478 224
                               Q459 222 449 199 Z"
                            fill="#713D2F"
                        />

                        <path
                            d="M454 202
                               Q479 214 501 200
                               Q480 220 454 202 Z"
                            fill="#FFF7E6"
                            stroke="none"
                        />

                        {/* FLOUR ON CHEEK */}

                        <g
                            fill="#FFF2D6"
                            stroke="none"
                            opacity="0.85"
                        >

                            <circle cx="541" cy="186" r="5" />

                            <circle cx="548" cy="181" r="3" />

                            <circle cx="546" cy="191" r="3" />

                        </g>

                    </g>

                </g>

            )}

            {/* ========================================
                SHARED WORK COUNTER
            ======================================== */}

            <rect
                y="415"
                width="960"
                height="125"
                fill={paint('counter')}
            />

            <path
                d="M0 531 H960"
                stroke="#815132"
                strokeWidth="6"
            />

            {/* ========================================
                CONDITIONAL COUNTER OBJECTS
            ======================================== */}

            {failedBatch ? (

                /* SCENE THREE — BAKED BAGELS */

                <FailedBatchCounter paint={paint} />

            ) : (

                /* SCENE TWO — DOUGH PREPARATION */

                <>

                    {/* FLOUR ON COUNTER */}

                    <ellipse
                        cx="480"
                        cy="473"
                        rx="147"
                        ry="42"
                        fill="#F5DFB9"
                        opacity="0.7"
                    />

                    {Array.from({ length: 45 }, (_, index) => {

                        const x = 350 + ((index * 47) % 260);

                        const y = 444 + ((index * 17) % 65);

                        return (

                            <circle
                                key={index}
                                cx={x}
                                cy={y}
                                r={1 + (index % 3) * 0.7}
                                fill="#FFF0D1"
                                opacity="0.65"
                            />

                        );

                    })}

                    {/* ========================================
                        MAIN BAGEL DOUGH
                    ======================================== */}

                    <g className="kitchen-dough">

                        <ellipse
                            cx="480"
                            cy="469"
                            rx="54"
                            ry="25"
                            fill="#A97846"
                            opacity="0.25"
                        />

                        <path
                            d="M425 455
                               a55 26 0 1 0 110 0
                               a55 26 0 1 0 -110 0

                               M461 455
                               a19 9 0 1 1 38 0
                               a19 9 0 1 1 -38 0"
                            fillRule="evenodd"
                            fill={paint('dough')}
                            stroke="#BD945E"
                            strokeWidth="3"
                        />

                        <path
                            d="M438 447 Q453 434 476 435"
                            fill="none"
                            stroke="#FFF2D1"
                            strokeWidth="4"
                            strokeLinecap="round"
                            opacity="0.7"
                        />

                    </g>

                    {/* ========================================
                        LEFT ARM
                    ======================================== */}

                    <g
                        className="kitchen-left-arm"
                        stroke="#654330"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    >

                        {/* SLEEVE */}

                        <path
                            d="M325 304
                               Q284 347 296 394
                               Q307 417 347 407
                               L378 367
                               Q352 319 325 304 Z"
                            fill={paint('shirt')}
                        />

                        {/* SLEEVE FOLDS */}

                        <path
                            d="M315 351 Q334 359 351 353
                               M309 369 Q330 379 351 373"
                            stroke="#C5A581"
                            strokeWidth="3"
                            fill="none"
                        />

                        {/* FOREARM AND HAND */}

                        <path
                            d="M317 389
                               Q351 376 378 404
                               L432 434
                               Q451 430 465 443
                               L458 455
                               Q450 460 436 451
                               L424 454
                               Q370 440 328 421
                               Q310 410 317 389 Z"
                            fill={paint('skin')}
                        />

                        {/* FINGER DETAILS */}

                        <path
                            d="M437 438 L449 449
                               M429 442 L439 453"
                            fill="none"
                            stroke="#B17B51"
                            strokeWidth="2"
                        />

                    </g>

                    {/* ========================================
                        RIGHT ARM
                    ======================================== */}

                    <g
                        className="kitchen-right-arm"
                        stroke="#654330"
                        strokeWidth="3.5"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    >

                        {/* SLEEVE */}

                        <path
                            d="M635 304
                               Q676 347 664 394
                               Q653 417 613 407
                               L582 367
                               Q608 319 635 304 Z"
                            fill={paint('shirt')}
                        />

                        {/* SLEEVE FOLDS */}

                        <path
                            d="M645 351 Q626 359 609 353
                               M651 369 Q630 379 609 373"
                            stroke="#C5A581"
                            strokeWidth="3"
                            fill="none"
                        />

                        {/* FOREARM AND HAND */}

                        <path
                            d="M643 389
                               Q609 376 582 404
                               L528 434
                               Q509 430 495 443
                               L502 455
                               Q510 460 524 451
                               L536 454
                               Q590 440 632 421
                               Q650 410 643 389 Z"
                            fill={paint('skin')}
                        />

                        {/* FINGER DETAILS */}

                        <path
                            d="M523 438 L511 449
                               M531 442 L521 453"
                            fill="none"
                            stroke="#B17B51"
                            strokeWidth="2"
                        />

                    </g>

                    {/* ========================================
                        ANIMATED FLOUR PARTICLES
                    ======================================== */}

                    <g fill="#FFF5DF">

                        {[
                            [447, 435, 4],
                            [467, 418, 3],
                            [500, 425, 4],
                            [521, 435, 2.5],
                            [458, 428, 2],
                            [511, 420, 3],
                        ].map(([x, y, r], index) => (

                            <circle
                                key={index}
                                className="kitchen-flour-particle"
                                cx={x}
                                cy={y}
                                r={r}
                                opacity="0"
                            />

                        ))}

                    </g>

                    {/* ========================================
                        FLOUR BAG
                    ======================================== */}

                    <g
                        stroke="#88613D"
                        strokeWidth="3"
                        strokeLinejoin="round"
                    >

                        <path
                            d="M18 352
                               Q50 338 96 352
                               L115 475
                               Q65 495 9 475 Z"
                            fill="#D5AC78"
                        />

                        <ellipse
                            cx="57"
                            cy="352"
                            rx="39"
                            ry="13"
                            fill="#FFF0D1"
                        />

                        <path
                            d="M22 353
                               Q57 369 92 353
                               L90 372
                               Q57 387 25 372 Z"
                            fill="#C69860"
                        />

                        <path
                            d="M25 400 Q19 438 27 461
                               M90 398 Q103 438 99 462"
                            stroke="#B48A59"
                            strokeWidth="3"
                            fill="none"
                        />

                    </g>

                    {/* ========================================
                        MIXING BOWL
                    ======================================== */}

                    <g
                        stroke="#88613D"
                        strokeWidth="3"
                    >

                        <path
                            d="M121 407
                               Q131 494 207 496
                               Q279 491 291 407 Z"
                            fill="#D6AE78"
                        />

                        <ellipse
                            cx="206"
                            cy="407"
                            rx="85"
                            ry="21"
                            fill="#F7DFB5"
                        />

                        <ellipse
                            cx="206"
                            cy="406"
                            rx="48"
                            ry="18"
                            fill={paint('dough')}
                        />

                        {/* BOWL DECORATION */}

                        <path
                            d="M136 441 Q206 465 276 441"
                            fill="none"
                            stroke="#87905F"
                            strokeWidth="4"
                            strokeDasharray="8 7"
                        />

                        <path
                            d="M139 450 Q206 474 273 450"
                            fill="none"
                            stroke="#A98B57"
                            strokeWidth="2"
                        />

                    </g>

                    {/* ========================================
                        WATER BOWL
                    ======================================== */}

                    <g
                        stroke="#A9B9B1"
                        strokeWidth="2.5"
                    >

                        <path
                            d="M284 466
                               Q290 516 327 518
                               Q365 515 372 466 Z"
                            fill="#DCE8E1"
                            fillOpacity="0.7"
                        />

                        <ellipse
                            cx="328"
                            cy="466"
                            rx="44"
                            ry="10"
                            fill="#EDF7F0"
                            fillOpacity="0.6"
                        />

                        <path
                            d="M296 483 Q302 504 316 508"
                            stroke="#FFFFFF"
                            strokeWidth="3"
                            fill="none"
                            opacity="0.65"
                        />

                    </g>

                    {/* ========================================
                        BAKING TRAY
                    ======================================== */}

                    <g
                        strokeLinejoin="round"
                        stroke="#56473D"
                        strokeWidth="3"
                    >

                        <path
                            d="M666 433
                               L927 415
                               L956 495
                               L700 516 Z"
                            fill="#6D594B"
                        />

                        <path
                            d="M680 440
                               L919 426
                               L941 487
                               L706 503 Z"
                            fill="#E9D5B2"
                        />

                        {/* UNBAKED BAGELS */}

                        {[
                            [736, 448],
                            [835, 440],
                            [793, 481],
                            [899, 474],
                        ].map(([x, y], index) => (

                            <g
                                key={index}
                                transform={`translate(${x} ${y})`}
                            >

                                <ellipse
                                    cx="0"
                                    cy="5"
                                    rx="35"
                                    ry="15"
                                    fill="#A77A4D"
                                    opacity="0.2"
                                    stroke="none"
                                />

                                <path
                                    d="M-35 0
                                       a35 15 0 1 0 70 0
                                       a35 15 0 1 0 -70 0

                                       M-11 0
                                       a11 5 0 1 1 22 0
                                       a11 5 0 1 1 -22 0"
                                    fillRule="evenodd"
                                    fill={paint('dough')}
                                    stroke="#C59C65"
                                    strokeWidth="2"
                                />

                            </g>

                        ))}

                    </g>

                    {/* ========================================
                        ROLLING PIN
                    ======================================== */}

                    <g transform="rotate(12 650 520)">

                        <rect
                            x="568"
                            y="515"
                            width="167"
                            height="10"
                            rx="5"
                            fill="#95603B"
                        />

                        <rect
                            x="589"
                            y="502"
                            width="125"
                            height="36"
                            rx="17"
                            fill="#D2A06A"
                            stroke="#95603B"
                            strokeWidth="3"
                        />

                        <path
                            d="M607 510 H695"
                            stroke="#E8BC87"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />

                    </g>

                </>

            )}

        </svg>

    );
}

export default KitchenIllustration;