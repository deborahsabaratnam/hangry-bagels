import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';
import '../styles/StudyRoomIllustration.css';

function StudyRoomIllustration() {
    const svgRef = useRef(null);
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

    const paint = (name) => `url(#${uid}-${name})`;

    useLayoutEffect(() => {
        const svg = svgRef.current;

        if (!svg) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const select = gsap.utils.selector(svg);

            // CHARACTER BREATHING

            gsap.to(select('.study-character'), {
                svgOrigin: '480 430',
                scaleY: 1.009,
                duration: 2.4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // NATURAL BLINKING

            gsap.timeline({
                repeat: -1,
                repeatDelay: 3.5,
                delay: 1.8,
            })
                .to(select('.study-eye'), {
                    scaleY: 0.06,
                    transformOrigin: '50% 50%',
                    duration: 0.1,
                    ease: 'power2.in',
                })
                .to(select('.study-eye'), {
                    scaleY: 1,
                    duration: 0.14,
                    ease: 'power2.out',
                });

            // LOOKING TOWARDS THE THOUGHT BUBBLE

            gsap.timeline({
                repeat: -1,
                repeatDelay: 1,
            })
                .to(select('.study-pupil'), {
                    x: -5,
                    y: -4,
                    duration: 0.7,
                    ease: 'sine.inOut',
                })
                .to(select('.study-pupil'), {
                    x: -5,
                    y: -4,
                    duration: 2.5,
                })
                .to(select('.study-pupil'), {
                    x: 0,
                    y: 3,
                    duration: 0.8,
                    ease: 'sine.inOut',
                })
                .to(select('.study-pupil'), {
                    x: 0,
                    y: 3,
                    duration: 2,
                });

            // GENTLE EYEBROW MOVEMENT

            gsap.to(select('.study-eyebrows'), {
                y: -2,
                duration: 2.8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // PLANT MOVEMENT

            gsap.to(select('.study-hanging-plant'), {
                rotation: 3,
                transformOrigin: '50% 0%',
                duration: 3.5,
                repeat: -1,
                yoyo: true,
                stagger: 0.8,
                ease: 'sine.inOut',
            });

            // MUG STEAM

            select('.study-steam').forEach((steam, index) => {
                gsap.fromTo(
                    steam,
                    {
                        y: 8,
                        opacity: 0,
                    },
                    {
                        keyframes: [
                            { opacity: 0.65, duration: 0.8 },
                            { opacity: 0, duration: 1.8 },
                        ],
                        y: -18,
                        duration: 2.6,
                        repeat: -1,
                        delay: index * 0.8,
                        ease: 'none',
                    }
                );
            });

            // SMALL STARS OUTSIDE THE WINDOW

            gsap.to(select('.study-night-star'), {
                opacity: 0.25,
                duration: 2,
                repeat: -1,
                yoyo: true,
                stagger: 0.4,
                ease: 'sine.inOut',
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <svg
            ref={svgRef}
            className="study-room-illustration"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="An animated medical student sitting at her study desk, imagining making bagels for her family"
        >
            <defs>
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

                <radialGradient id={`${uid}-hair`}>
                    <stop offset="0%" stopColor="#654331" />
                    <stop offset="100%" stopColor="#35231E" />
                </radialGradient>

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

                <linearGradient
                    id={`${uid}-desk`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#C99660" />
                    <stop offset="100%" stopColor="#A96E42" />
                </linearGradient>

                <radialGradient id={`${uid}-lamp-glow`}>
                    <stop
                        offset="0%"
                        stopColor="#FFE7A5"
                        stopOpacity="0.45"
                    />
                    <stop
                        offset="100%"
                        stopColor="#FFE7A5"
                        stopOpacity="0"
                    />
                </radialGradient>
            </defs>

            {/* ROOM BACKGROUND */}

            <rect
                width="960"
                height="540"
                fill={paint('wall')}
            />

            {/* WINDOW */}

            <g className="study-window">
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

                <circle
                    cx="344"
                    cy="64"
                    r="23"
                    fill="#F8E9B4"
                />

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
                        className="study-night-star"
                        cx={x}
                        cy={y}
                        r="2"
                        fill="#FFF1D4"
                    />
                ))}

                {/* TREES OUTSIDE */}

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

                {/* WINDOW DIVIDERS */}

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

            {/* BOOKSHELVES */}

            {[0, 791].map((shelfX, shelfIndex) => (
                <g
                    key={shelfIndex}
                    transform={`translate(${shelfX} 0)`}
                >
                    <rect
                        width="169"
                        height="405"
                        fill="#805536"
                    />

                    {[18, 139, 264].map((y, row) => (
                        <g key={row}>
                            <rect
                                x="9"
                                y={y}
                                width="150"
                                height="112"
                                fill="#BD946A"
                            />

                            {[0, 1, 2, 3, 4, 5].map((book) => {
                                const height =
                                    65 + ((book * 13 + row * 7) % 35);

                                const colours = [
                                    '#E6C28B',
                                    '#82937A',
                                    '#B16F50',
                                    '#596C7C',
                                    '#EAD6B3',
                                    '#A67552',
                                ];

                                return (
                                    <g key={book}>
                                        <rect
                                            x={16 + book * 23}
                                            y={y + 112 - height}
                                            width="20"
                                            height={height}
                                            rx="2"
                                            fill={colours[
                                                (book + row + shelfIndex) % 6
                                            ]}
                                            stroke="#674630"
                                            strokeWidth="1.5"
                                        />

                                        <path
                                            d={`M${19 + book * 23}
                                                ${y + 112 - height + 12}
                                                h14`}
                                            stroke="#F5DFC0"
                                            strokeWidth="2"
                                            opacity="0.7"
                                        />
                                    </g>
                                );
                            })}
                        </g>
                    ))}
                </g>
            ))}

            {/* HANGING PLANTS */}

            {[44, 890].map((x, index) => (
                <g
                    key={index}
                    transform={`translate(${x} 0)`}
                >
                    <g className="study-hanging-plant">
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
                        ].map(([cx, cy, angle], leaf) => (
                            <ellipse
                                key={leaf}
                                cx={cx}
                                cy={cy}
                                rx="13"
                                ry="23"
                                transform={`rotate(${angle} ${cx} ${cy})`}
                                fill={
                                    leaf % 2
                                        ? '#82965C'
                                        : '#748B56'
                                }
                            />
                        ))}
                    </g>
                </g>
            ))}

            {/* CHAIR */}

            <rect
                x="305"
                y="300"
                width="325"
                height="190"
                rx="45"
                fill="#976443"
                stroke="#68452F"
                strokeWidth="5"
            />

            {/* ==================================
                MEDICAL STUDENT
            ================================== */}

            <g
                className="study-character"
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

                <path
                    d="M430 250 Q480 303 535 250"
                    fill="none"
                    stroke="#C5A581"
                    strokeWidth="12"
                />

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

                <g className="study-eyebrows">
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
                    <g className="study-eye" key={index}>
                        <ellipse
                            cx={x}
                            cy="151"
                            rx="19"
                            ry="22"
                            fill="#FFF9EF"
                            stroke="#654330"
                            strokeWidth="2.5"
                        />

                        <g className="study-pupil" stroke="none">
                            <circle
                                cx={x - 2}
                                cy="151"
                                r="12"
                                fill="#35231E"
                            />

                            <circle
                                cx={x - 6}
                                cy="146"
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

                {/* SMILE */}

                <path
                    d="M449 199 Q478 217 506 196"
                    stroke="#663A2C"
                    strokeWidth="4"
                    fill="none"
                />

                {/* LEFT SLEEVE */}

                <path
                    d="M344 400
                       Q344 366 374 326
                       L398 282
                       L433 300
                       L406 378
                       Q392 425 359 432 Z"
                    fill={paint('shirt')}
                />

                {/* HAND RESTING AGAINST CHEEK */}

                <path
                    d="M396 287
                       L414 230
                       Q390 218 394 196
                       Q394 180 404 182
                       Q415 181 420 199
                       L435 210
                       Q449 221 438 239
                       L431 300 Z"
                    fill={paint('skin')}
                />

                {/* CUFF */}

                <path
                    d="M389 284
                       L435 302
                       L423 328
                       L377 311 Z"
                    fill="#E3C8A5"
                />

                {/* RIGHT ARM */}

                <path
                    d="M623 328
                       Q670 361 664 414
                       Q658 441 618 440
                       L466 436
                       L466 399
                       L600 389"
                    fill={paint('shirt')}
                />

                <path
                    d="M466 399
                       Q437 395 418 408
                       Q405 422 426 434
                       L466 436 Z"
                    fill={paint('skin')}
                />
            </g>

            {/* DESK */}

            <rect
                y="430"
                width="960"
                height="110"
                fill={paint('desk')}
            />

            <path
                d="M0 439 H960 M0 526 H960"
                stroke="#815132"
                strokeWidth="5"
            />

            {/* STUDY LAMP */}

            <g
                stroke="#674630"
                strokeWidth="3"
                strokeLinejoin="round"
            >
                <path
                    d="M48 420 L79 258 L135 169"
                    fill="none"
                    strokeWidth="9"
                    strokeLinecap="round"
                />

                <ellipse
                    cx="52"
                    cy="424"
                    rx="42"
                    ry="9"
                    fill="#8B613C"
                />

                <path
                    d="M91 176
                       Q102 112 155 126
                       Q197 136 202 181 Z"
                    fill="#D4A04C"
                    transform="rotate(-18 147 159)"
                />

                <ellipse
                    cx="149"
                    cy="183"
                    rx="58"
                    ry="9"
                    fill="#FFE4A0"
                    transform="rotate(-18 149 183)"
                />
            </g>

            {/* SOFT LAMP LIGHT */}

            <ellipse
                cx="158"
                cy="285"
                rx="150"
                ry="140"
                fill={paint('lamp-glow')}
                pointerEvents="none"
            />

            {/* YELLOW MUG */}

            <g stroke="#674630" strokeWidth="3">
                <path
                    d="M126 371
                       H180 V422
                       Q153 439 126 422 Z"
                    fill="#EAB83F"
                />

                <path
                    d="M180 381
                       Q211 373 201 405
                       Q195 417 180 415"
                    fill="none"
                    stroke="#EAB83F"
                    strokeWidth="8"
                />

                <ellipse
                    cx="153"
                    cy="371"
                    rx="27"
                    ry="6"
                    fill="#C79530"
                />
            </g>

            {/* STEAM */}

            <g
                fill="none"
                stroke="#FFF4DF"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.5"
            >
                <path
                    className="study-steam"
                    d="M143 359 Q132 347 144 334"
                />

                <path
                    className="study-steam"
                    d="M162 357 Q151 345 163 330"
                />
            </g>

            {/* NOTEBOOK */}

            <g strokeLinejoin="round">
                <path
                    d="M218 450
                       L339 443
                       L311 495
                       L186 500 Z"
                    fill="#FFF1D9"
                    stroke="#674630"
                    strokeWidth="3"
                />

                <path
                    d="M224 463 L307 457
                       M216 474 L295 468
                       M209 485 L284 479"
                    stroke="#C8A987"
                    strokeWidth="2"
                />

                <path
                    d="M236 451 L295 434"
                    stroke="#493A30"
                    strokeWidth="5"
                    strokeLinecap="round"
                />
            </g>

            {/* OPEN MEDICAL TEXTBOOK */}

            <g strokeLinejoin="round">
                <path
                    d="M331 509
                       L369 443
                       Q436 428 481 454
                       Q534 428 598 443
                       L644 509
                       Q548 491 481 513
                       Q408 491 331 509 Z"
                    fill="#FFF3DE"
                    stroke="#674630"
                    strokeWidth="3"
                />

                <path
                    d="M481 454 V513
                       M371 459 Q430 446 466 465
                       M363 473 Q426 459 466 479
                       M355 487 Q419 472 466 492
                       M496 466 Q540 449 587 459
                       M496 480 Q548 465 598 473"
                    fill="none"
                    stroke="#C5A88A"
                    strokeWidth="2"
                />

                {/* HEART DIAGRAM */}

                <path
                    d="M540 467
                       C520 448 508 474 539 492
                       C570 474 561 450 540 467 Z"
                    fill="#CB806C"
                />
            </g>

            {/* STACKED MEDICAL BOOKS */}

            <g stroke="#674630" strokeWidth="3">
                <rect
                    x="790"
                    y="444"
                    width="156"
                    height="35"
                    rx="5"
                    fill="#516478"
                />

                <rect
                    x="801"
                    y="411"
                    width="145"
                    height="35"
                    rx="5"
                    fill="#7E8C78"
                />

                <path
                    d="M816 422 H935
                       M805 456 H935"
                    stroke="#EAD6B3"
                    strokeWidth="13"
                />
            </g>

            {/* STETHOSCOPE */}

            <g strokeLinecap="round">
                <path
                    d="M689 452
                       Q666 480 708 496
                       Q757 516 781 485
                       Q794 462 761 462
                       Q727 462 734 482"
                    fill="none"
                    stroke="#35444A"
                    strokeWidth="7"
                />

                <circle
                    cx="689"
                    cy="450"
                    r="13"
                    fill="#D4C4A8"
                    stroke="#35444A"
                    strokeWidth="3"
                />

                <circle
                    cx="689"
                    cy="450"
                    r="7"
                    fill="#A7A79E"
                />

                <path
                    d="M734 482 L726 492"
                    stroke="#35444A"
                    strokeWidth="7"
                />
            </g>
        </svg>
    );
}

export default StudyRoomIllustration;