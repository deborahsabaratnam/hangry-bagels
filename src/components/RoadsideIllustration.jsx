import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';

import '../styles/RoadsideIllustration.css';

function Bagel({ x, y, scale = 1, paint }) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>
            <ellipse
                cy="5"
                rx="25"
                ry="12"
                fill="#67432C"
                opacity="0.2"
            />

            <path
                d="M-25 0
                   a25 13 0 1 0 50 0
                   a25 13 0 1 0 -50 0
                   M-8 0
                   a8 4 0 1 1 16 0
                   a8 4 0 1 1 -16 0"
                fillRule="evenodd"
                fill={paint('bagel')}
                stroke="#9B602F"
                strokeWidth="1.8"
            />

            <path
                d="M-18 -5 Q-8 -12 5 -9"
                fill="none"
                stroke="#F7D18D"
                strokeWidth="2"
                strokeLinecap="round"
            />

            {[
                [-14, 3],
                [-10, -7],
                [4, -8],
                [16, -2],
                [12, 6],
                [-2, 9],
            ].map(([sx, sy], index) => (
                <ellipse
                    key={index}
                    cx={sx}
                    cy={sy}
                    rx="1.8"
                    ry="0.9"
                    fill="#F6E2B3"
                    transform={`rotate(${index * 35} ${sx} ${sy})`}
                />
            ))}
        </g>
    );
}


// ========================================
// PAPER BAG
// ========================================

function PaperBag({ x, y, scale = 1 }) {
    return (
        <g
            transform={`translate(${x} ${y}) scale(${scale})`}
            stroke="#A77A48"
            strokeWidth="2"
            strokeLinejoin="round"
        >
            <path
                d="M-27 -38
                   L25 -38
                   L31 37
                   L-30 37 Z"
                fill="#DDB783"
            />

            <path
                d="M25 -38 L36 -28 L39 29 L31 37 Z"
                fill="#BE925D"
            />

            <path
                d="M-27 -38 L-17 -47 L25 -38"
                fill="#F2D2A2"
            />

            <path
                d="M-5 -38 L-3 37"
                stroke="#E8AA3B"
                strokeWidth="8"
            />

            <path
                d="M8 -38 L10 37"
                stroke="#FFF0D0"
                strokeWidth="4"
            />

            <circle
                cx="3"
                cy="0"
                r="14"
                fill="#FFF9EF"
                stroke="none"
            />

            <text
                x="3"
                y="-1"
                textAnchor="middle"
                fontSize="5.5"
                fontWeight="800"
                fill="#67432C"
                stroke="none"
            >
                HANGRY
            </text>

            <text
                x="3"
                y="6"
                textAnchor="middle"
                fontSize="5.5"
                fontWeight="800"
                fill="#67432C"
                stroke="none"
            >
                BAGELS
            </text>
        </g>
    );
}


// ========================================
// FEMALE CHARACTER HEAD
// ========================================

function FemaleHead({
    paint,
    headband = false,
    lookLeft = false,
    hairColour = '#39271F',
}) {
    return (
        <g
            transform={lookLeft ? 'scale(-1 1)' : undefined}
            stroke="#654330"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
        >

            {/* CURLY BACK HAIR */}

            <path
                d="M-47 8
                   Q-66 -9 -55 -31
                   Q-67 -54 -44 -67
                   Q-42 -89 -17 -86
                   Q7 -101 24 -82
                   Q52 -87 58 -59
                   Q76 -42 60 -17
                   Q75 8 54 26
                   Q69 46 45 61
                   Q19 77 -8 56
                   L-41 48 Z"
                fill={hairColour}
                stroke="#35231E"
            />

            {/* PONYTAIL */}

            <path
                d="M-42 -8
                   Q-83 -5 -77 30
                   Q-91 53 -70 70
                   Q-82 94 -56 105
                   Q-28 103 -34 75
                   Q-16 54 -33 34 Z"
                fill={hairColour}
                stroke="#35231E"
            />

            <path
                d="M-58 13
                   Q-73 30 -57 43
                   Q-69 62 -53 76"
                stroke="#76513B"
                strokeWidth="3"
                fill="none"
            />

            {/* EAR */}

            <ellipse
                cx="-42"
                cy="-7"
                rx="10"
                ry="15"
                fill={paint('skin')}
            />

            {/* FACE */}

            <path
                d="M-42 -43
                   Q-36 -73 3 -71
                   Q43 -71 49 -35
                   L49 -13
                   Q58 -4 49 1
                   Q46 37 13 48
                   Q-24 48 -38 17 Z"
                fill={paint('skin')}
            />

            {/* FRONT HAIR */}

            <path
                d="M-43 -26
                   Q-63 -67 -23 -80
                   Q8 -96 33 -74
                   Q57 -62 49 -35
                   Q31 -40 17 -62
                   Q-8 -38 -43 -26 Z"
                fill={hairColour}
                stroke="#35231E"
            />

            {/* HEADBAND */}

            {headband && (
                <g>
                    <path
                        d="M-49 -34
                           Q-49 -78 -8 -85
                           Q19 -88 36 -70"
                        fill="none"
                        stroke="#344C70"
                        strokeWidth="12"
                    />

                    {[
                        [-42, -52],
                        [-28, -71],
                        [-8, -80],
                        [15, -79],
                    ].map(([x, y], index) => (
                        <path
                            key={index}
                            d={`M${x - 3} ${y}
                                l6 -3
                                l-2 7 Z`}
                            fill="#D6AE78"
                            stroke="none"
                        />
                    ))}
                </g>
            )}

            {/* EYEBROWS */}

            <path
                d="M-22 -30 Q-10 -37 2 -30
                   M20 -30 Q31 -36 40 -28"
                fill="none"
                stroke="#493024"
                strokeWidth="3.5"
            />

            {/* EYES */}

            {[-10, 30].map((x) => (
                <g
                    key={x}
                    className="roadside-eye"
                >
                    <ellipse
                        cx={x}
                        cy="-15"
                        rx="10"
                        ry="12"
                        fill="#FFF9EF"
                    />

                    <circle
                        cx={x + 3}
                        cy="-14"
                        r="6"
                        fill="#35231E"
                        stroke="none"
                    />

                    <circle
                        cx={x + 1}
                        cy="-17"
                        r="2"
                        fill="#FFFFFF"
                        stroke="none"
                    />
                </g>
            ))}

            {/* NOSE */}

            <path
                d="M12 -14 Q8 0 16 2"
                fill="none"
                stroke="#AA714B"
            />

            {/* CHEEKS */}

            <ellipse
                cx="-18"
                cy="9"
                rx="10"
                ry="5"
                fill="#D68E77"
                opacity="0.55"
                stroke="none"
            />

            <ellipse
                cx="37"
                cy="8"
                rx="8"
                ry="5"
                fill="#D68E77"
                opacity="0.55"
                stroke="none"
            />

            {/* CLOSED-MOUTH SMILE */}

            <path
                d="M-1 21 Q17 32 34 18"
                fill="none"
                stroke="#824B38"
                strokeWidth="3"
            />

            {/* EARRING */}

            <circle
                cx="-42"
                cy="6"
                r="3"
                fill="#E8C579"
                stroke="none"
            />

        </g>
    );
}


// ========================================
// WAITING CUSTOMER
// ========================================

function WaitingCustomer({
    x,
    y,
    scale = 1,
    shirt = '#A66D96',
    trousers = '#8DABBB',
    paint,
    holdingBag = false,
}) {
    return (
        <g transform={`translate(${x} ${y}) scale(${scale})`}>

            <g className="roadside-waiting-customer">

                {/* LEGS */}

                <path
                    d="M-35 155 L-34 292
                       L-4 292 L8 190
                       L18 292 L49 292
                       L45 155 Z"
                    fill={trousers}
                    stroke="#51483F"
                    strokeWidth="3"
                />

                {/* SHOES */}

                <path
                    d="M-35 286
                       L-3 286
                       L4 301
                       H-48 Z
                       M18 286
                       H49
                       L61 301
                       H18 Z"
                    fill="#674C3B"
                />

                {/* NECK */}

                <rect
                    x="-15"
                    y="25"
                    width="31"
                    height="39"
                    rx="8"
                    fill={paint('skin')}
                />

                {/* SHIRT */}

                <path
                    d="M-20 52
                       Q-53 53 -58 87
                       L-41 112
                       L-35 170
                       Q5 183 46 170
                       L48 108
                       L64 91
                       Q55 54 21 52 Z"
                    fill={shirt}
                    stroke="#654330"
                    strokeWidth="3"
                />

                {/* ARMS */}

                <path
                    d="M-52 91
                       Q-60 136 -48 181
                       Q-42 195 -33 184
                       L-30 109 Z"
                    fill={paint('skin')}
                    stroke="#654330"
                    strokeWidth="2.5"
                />

                <path
                    d="M49 91
                       L62 144
                       L51 183
                       Q43 193 37 181
                       L40 145 L32 108 Z"
                    fill={paint('skin')}
                    stroke="#654330"
                    strokeWidth="2.5"
                />

                <FemaleHead
                    paint={paint}
                    lookLeft
                />

                {holdingBag && (
                    <PaperBag
                        x={-33}
                        y={130}
                        scale={0.8}
                    />
                )}

            </g>

        </g>
    );
}


// ========================================
// MAIN ILLUSTRATION
// ========================================

function RoadsideIllustration() {

    const svgRef = useRef(null);

    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

    const paint = (name) => `url(#${uid}-${name})`;


    // ========================================
    // GSAP ANIMATIONS
    // ========================================

    useLayoutEffect(() => {

        if (!svgRef.current) return;

        const mm = gsap.matchMedia();

        mm.add(
            '(prefers-reduced-motion: no-preference)',
            () => {

                const select = gsap.utils.selector(svgRef.current);

                // TREE MOVEMENT

                gsap.to(select('.roadside-tree-canopy'), {
                    rotation: 1.2,
                    transformOrigin: '50% 0%',
                    duration: 4,
                    repeat: -1,
                    yoyo: true,
                    stagger: 0.3,
                    ease: 'sine.inOut',
                });

                // HANGING BRAND SIGN

                gsap.to(select('.roadside-sign'), {
                    rotation: 2,
                    svgOrigin: '145 90',
                    duration: 2.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // ISITHA PREPARING BAGELS

                gsap.set(select('.roadside-tongs-arm'), {
                    svgOrigin: '285 255',
                });

                gsap.to(select('.roadside-tongs-arm'), {
                    rotation: -7,
                    duration: 1.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                gsap.to(select('.roadside-isitha-head'), {
                    rotation: -2,
                    svgOrigin: '310 218',
                    duration: 1.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // SYNCHRONISED BAG HANDOVER

                const handover = gsap.timeline({
                    repeat: -1,
                    repeatDelay: 1.2,
                    defaults: {
                        ease: 'sine.inOut',
                    },
                });

                handover

                    .to(select('.roadside-handover'), {
                        x: 5,
                        y: -3,
                        duration: 1.2,
                    }, 0)

                    .to(select('.roadside-founder-head'), {
                        rotation: 1.5,
                        svgOrigin: '425 238',
                        duration: 1.2,
                    }, 0)

                    .to(select('.roadside-handover'), {
                        x: 0,
                        y: 0,
                        duration: 1.2,
                    }, 1.5)

                    .to(select('.roadside-founder-head'), {
                        rotation: 0,
                        duration: 1.2,
                    }, 1.5);

                // WAITING CUSTOMERS

                gsap.to(select('.roadside-waiting-customer'), {
                    rotation: 0.6,
                    transformOrigin: '50% 100%',
                    duration: 2.8,
                    repeat: -1,
                    yoyo: true,
                    stagger: 0.4,
                    ease: 'sine.inOut',
                });

                // ========================================
                // NATURAL BLINKING
                // ========================================

                //const eyes = select('.roadside-eye');

                //eyes.forEach((eye) => {

                //    const bounds = eye.getBBox();

                //    const centerX = bounds.x + bounds.width / 2;
                //    const centerY = bounds.y + bounds.height / 2;

                    //gsap.set(eye, {
                    //    transformOrigin: `${centerX}px ${centerY}px`,
                    //    smoothOrigin: false,
                    //});

                //});

                //for (let index = 0; index < eyes.length; index += 2) {

                    //const eyePair = eyes.slice(index, index + 2);

                    //gsap.timeline({
                        repeat: -1,
                        //repeatDelay: 3.5 + (index % 3) * 0.4,
                        //delay: 0.8 + index * 0.15,
                    //})

                        //.to(eyePair, {
                            //scaleY: 0.08,
                            //duration: 0.1,
                            //ease: 'power2.in',
                        //})

                        //.to(eyePair, {
                            //scaleY: 1,
                           // duration: 0.15,
                            //ease: 'power2.out',
                        //});

                //}

                // FLOATING SUNLIGHT

                gsap.to(select('.roadside-sunlight'), {
                    opacity: 0.35,
                    duration: 3,
                    repeat: -1,
                    yoyo: true,
                    stagger: 0.2,
                    ease: 'sine.inOut',
                });

            }
        );

        return () => mm.revert();

    }, []);


    return (
        <svg
            ref={svgRef}
            className="roadside-illustration"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="An animated illustration of the Hangry Bagels founders serving customers at their first roadside pop-up"
        >

            {/* ========================================
                GRADIENT DEFINITIONS
            ======================================== */}

            <defs>

                <linearGradient
                    id={`${uid}-sky`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#C9DFE7" />
                    <stop offset="100%" stopColor="#F8E5BA" />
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
                    x2="70%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#E8C69C" />
                    <stop offset="100%" stopColor="#C6A078" />
                </linearGradient>

                <linearGradient
                    id={`${uid}-car`}
                    x1="0%"
                    y1="0%"
                    x2="70%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#985047" />
                    <stop offset="100%" stopColor="#612C2B" />
                </linearGradient>

                <linearGradient
                    id={`${uid}-road`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#C8BBA4" />
                    <stop offset="100%" stopColor="#A58D74" />
                </linearGradient>

                <radialGradient
                    id={`${uid}-bagel`}
                    cx="35%"
                    cy="25%"
                    r="85%"
                >
                    <stop offset="0%" stopColor="#E7AD61" />
                    <stop offset="60%" stopColor="#BA7435" />
                    <stop offset="100%" stopColor="#79401F" />
                </radialGradient>

            </defs>


            {/* ========================================
                SKY
            ======================================== */}

            <rect
                width="960"
                height="540"
                fill={paint('sky')}
            />


            {/* ========================================
                DISTANT BUILDINGS
            ======================================== */}

            <g opacity="0.8">

                <rect
                    x="690"
                    y="105"
                    width="270"
                    height="230"
                    fill="#D9C3A4"
                />

                <path
                    d="M665 114 L810 45 L978 114 Z"
                    fill="#B68B6B"
                />

                {[725, 800, 875].map((x) => (
                    <g key={x}>
                        <rect
                            x={x}
                            y="155"
                            width="48"
                            height="67"
                            fill="#879DA3"
                            stroke="#F1DFC3"
                            strokeWidth="6"
                        />

                        <path
                            d={`M${x + 24} 155 V222`}
                            stroke="#F1DFC3"
                            strokeWidth="4"
                        />
                    </g>
                ))}

            </g>


            {/* ========================================
                BACKGROUND TREES
            ======================================== */}

            <g>

                <path
                    d="M650 350
                       L662 105
                       L610 25
                       L632 18
                       L680 88
                       L723 0
                       L745 0
                       L700 110
                       L700 350 Z"
                    fill="#826044"
                />

                <g className="roadside-tree-canopy">

                    {[
                        [470, 25, 100],
                        [570, 10, 95],
                        [680, 15, 110],
                        [790, 20, 105],
                        [910, 5, 100],
                    ].map(([x, y, r], index) => (
                        <circle
                            key={index}
                            cx={x}
                            cy={y}
                            r={r}
                            fill={
                                index % 2
                                    ? '#718653'
                                    : '#84985D'
                            }
                        />
                    ))}

                    {Array.from({ length: 30 }, (_, index) => (
                        <ellipse
                            key={index}
                            cx={410 + ((index * 83) % 550)}
                            cy={(index * 37) % 105}
                            rx="18"
                            ry="9"
                            fill={
                                index % 2
                                    ? '#B5BB70'
                                    : '#9CA65D'
                            }
                            transform={`rotate(
                                ${index * 27}
                                ${410 + ((index * 83) % 550)}
                                ${(index * 37) % 105}
                            )`}
                        />
                    ))}

                </g>

            </g>


            {/* ========================================
                ROAD
            ======================================== */}

            <rect
                y="325"
                width="960"
                height="215"
                fill={paint('road')}
            />

            <path
                d="M0 357 H960"
                stroke="#E6D7BD"
                strokeWidth="13"
            />

            {Array.from({ length: 35 }, (_, index) => (
                <ellipse
                    key={index}
                    className="roadside-sunlight"
                    cx={(index * 79) % 960}
                    cy={375 + ((index * 37) % 165)}
                    rx={12 + (index % 4) * 8}
                    ry="5"
                    fill="#F9E2A7"
                    opacity="0.55"
                    transform={`rotate(-15
                        ${(index * 79) % 960}
                        ${375 + ((index * 37) % 165)}
                    )`}
                />
            ))}


            {/* ========================================
                BACKGROUND PARKED CAR
            ======================================== */}

            <g opacity="0.9">

                <path
                    d="M492 278
                       L550 218
                       H680
                       L745 274
                       L797 290
                       V367
                       H470
                       V301 Z"
                    fill="#4B5D61"
                    stroke="#39484C"
                    strokeWidth="4"
                />

                <path
                    d="M558 232
                       H613
                       V274
                       H520 Z
                       M626 232
                       H674
                       L720 274
                       H626 Z"
                    fill="#9AAFB2"
                />

                {[525, 738].map((x) => (
                    <g key={x}>
                        <circle
                            cx={x}
                            cy="365"
                            r="30"
                            fill="#343536"
                        />
                        <circle
                            cx={x}
                            cy="365"
                            r="16"
                            fill="#A6A5A0"
                        />
                    </g>
                ))}

            </g>


            {/* ========================================
                BACKGROUND CUSTOMERS
            ======================================== */}

            <WaitingCustomer
                x={901}
                y={218}
                scale={0.76}
                shirt="#554C48"
                trousers="#A89472"
                paint={paint}
                holdingBag
            />

            <WaitingCustomer
                x={814}
                y={206}
                scale={0.84}
                shirt="#BA7666"
                trousers="#65534D"
                paint={paint}
            />

            <WaitingCustomer
                x={743}
                y={194}
                scale={0.98}
                shirt="#A66D96"
                trousers="#8DABBB"
                paint={paint}
            />


            {/* ========================================
                MAROON CAR — OPEN BOOT
            ======================================== */}

            <g
                stroke="#542B29"
                strokeWidth="4"
                strokeLinejoin="round"
            >

                {/* CAR BODY */}

                <path
                    d="M0 139
                       Q78 115 181 145
                       L278 226
                       L320 391
                       L292 477
                       H0 Z"
                    fill={paint('car')}
                />

                {/* DARK BOOT INTERIOR */}

                <path
                    d="M23 148
                       Q121 130 191 161
                       L257 237
                       L276 386
                       H23 Z"
                    fill="#3B302A"
                />

                {/* OPEN BOOT LID */}

                <path
                    d="M0 140
                       L14 35
                       Q121 -18 270 18
                       L372 69
                       L357 90
                       Q177 39 48 79
                       L24 153 Z"
                    fill={paint('car')}
                />

                <path
                    d="M48 79
                       Q177 39 357 90
                       L302 113
                       Q170 69 66 110 Z"
                    fill="#422B28"
                />

                {/* BOOT SUPPORT */}

                <path
                    d="M25 140 L71 83
                       M257 237 L312 103"
                    stroke="#56473D"
                    strokeWidth="7"
                />

                {/* REAR LIGHT */}

                <rect
                    x="4"
                    y="310"
                    width="32"
                    height="101"
                    rx="5"
                    fill="#AD5141"
                />

                <rect
                    x="7"
                    y="335"
                    width="26"
                    height="22"
                    fill="#E5B46B"
                    stroke="none"
                />

                {/* REAR BUMPER */}

                <path
                    d="M0 442
                       Q133 461 292 434
                       L292 474
                       H0 Z"
                    fill="#6B3934"
                />

            </g>


            {/* ========================================
                ISITHA — BODY
            ======================================== */}

            <g
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                <path
                    d="M268 214
                       Q231 222 229 272
                       L250 304
                       L251 389
                       H364
                       L362 294
                       L383 271
                       Q376 220 339 214 Z"
                    fill={paint('shirt')}
                />

                <rect
                    x="293"
                    y="186"
                    width="32"
                    height="46"
                    rx="10"
                    fill={paint('skin')}
                />

                <path
                    d="M284 220 Q308 248 337 220"
                    stroke="#B28D65"
                    strokeWidth="7"
                    fill="none"
                />

                {/* SHIRT LOGO */}

                <g
                    fontSize="8"
                    fontWeight="700"
                    fill="#795536"
                    stroke="none"
                >
                    <text x="325" y="266">HANGRY</text>
                    <text x="325" y="275">BAGELS</text>
                </g>

                {/* HEAD */}

                <g className="roadside-isitha-head">

                    <ellipse
                        cx="310"
                        cy="158"
                        rx="47"
                        ry="58"
                        fill={paint('skin')}
                    />

                    {/* CURLY HAIR */}

                    <g
                        fill="#382820"
                        stroke="#35231E"
                    >
                        {[
                            [274, 111, 19],
                            [294, 95, 22],
                            [320, 96, 23],
                            [344, 111, 20],
                            [352, 135, 17],
                            [269, 135, 17],
                            [306, 120, 24],
                            [331, 123, 19],
                        ].map(([x, y, r], index) => (
                            <circle
                                key={index}
                                cx={x}
                                cy={y}
                                r={r}
                            />
                        ))}
                    </g>

                    {/* EYES */}

                    {[291, 329].map((x) => (
                        <g
                            key={x}
                            className="roadside-eye"
                        >
                            <ellipse
                                cx={x}
                                cy="155"
                                rx="10"
                                ry="9"
                                fill="#FFF9EF"
                            />

                            <circle
                                cx={x}
                                cy="159"
                                r="5"
                                fill="#35231E"
                                stroke="none"
                            />
                        </g>
                    ))}

                    {/* GLASSES */}

                    <g
                        fill="none"
                        stroke="#302219"
                        strokeWidth="4"
                    >
                        <rect
                            x="275"
                            y="141"
                            width="31"
                            height="26"
                            rx="7"
                        />

                        <rect
                            x="314"
                            y="141"
                            width="31"
                            height="26"
                            rx="7"
                        />

                        <path d="M306 150 H314" />
                    </g>

                    <path
                        d="M309 155 Q302 174 313 173"
                        fill="none"
                        stroke="#AA714B"
                    />

                    <path
                        d="M294 187 Q309 197 327 185"
                        fill="none"
                        stroke="#824B38"
                    />

                </g>

                {/* OTHER ARM */}

                <path
                    d="M360 278
                       Q369 316 335 333
                       L285 349
                       Q273 346 277 333
                       L323 306
                       L337 271 Z"
                    fill={paint('skin')}
                />

                <Bagel
                    x={280}
                    y={339}
                    scale={0.65}
                    paint={paint}
                />

            </g>


            {/* ========================================
                BAGEL DISPLAY TABLE
            ======================================== */}

            <g>

                <path
                    d="M24 345
                       L282 345
                       L319 421
                       L24 432 Z"
                    fill="#C49A68"
                    stroke="#785236"
                    strokeWidth="4"
                />

                {/* TABLE CLOTH */}

                <path
                    d="M222 362
                       L299 371
                       L308 477
                       L228 470 Z"
                    fill="#E9BD59"
                />

                <path
                    d="M242 365 L247 472
                       M267 367 L273 474
                       M289 369 L295 476
                       M225 391 L302 400
                       M227 420 L305 429
                       M228 449 L307 458"
                    stroke="#FFF0CE"
                    strokeWidth="8"
                    opacity="0.85"
                />

                {/* BAGEL TRAYS */}

                {[
                    [30, 365],
                    [163, 347],
                ].map(([x, y], index) => (
                    <g
                        key={index}
                        transform={`translate(${x} ${y})`}
                    >
                        <path
                            d="M0 0 H115 L137 50 H-3 Z"
                            fill="#776457"
                            stroke="#51463E"
                            strokeWidth="3"
                        />

                        <path
                            d="M8 6 H109 L126 42 H6 Z"
                            fill="#E8D2AB"
                        />

                        {[
                            [29, 13],
                            [79, 13],
                            [36, 33],
                            [91, 33],
                        ].map(([bx, by], bagelIndex) => (
                            <Bagel
                                key={bagelIndex}
                                x={bx}
                                y={by}
                                scale={0.85}
                                paint={paint}
                            />
                        ))}
                    </g>
                ))}

            </g>


            {/* ========================================
                ISITHA'S ANIMATED TONGS ARM
            ======================================== */}

            <g
                className="roadside-tongs-arm"
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
            >

                <path
                    d="M249 269
                       Q235 299 224 317
                       L213 340
                       Q209 352 222 354
                       Q233 351 243 331
                       L277 282 Z"
                    fill={paint('skin')}
                />

                {/* GLOVE */}

                <path
                    d="M211 332
                       Q225 326 234 339
                       L230 352
                       Q221 362 209 352 Z"
                    fill="#E7DDD0"
                    fillOpacity="0.85"
                />

                {/* TONGS */}

                <path
                    d="M219 350 L202 376
                       M226 352 L221 379"
                    fill="none"
                    stroke="#B8B8AD"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                <Bagel
                    x={211}
                    y={380}
                    scale={0.65}
                    paint={paint}
                />

            </g>


            {/* ========================================
                HANGING HANGRY BAGELS SIGN
            ======================================== */}

            <g className="roadside-sign">

                <path
                    d="M91 72 L73 120
                       M201 76 L219 120"
                    fill="none"
                    stroke="#CDA16B"
                    strokeWidth="4"
                />

                <rect
                    x="45"
                    y="119"
                    width="202"
                    height="133"
                    rx="3"
                    fill="#F3DFB9"
                    stroke="#B38B58"
                    strokeWidth="3"
                />

                <text
                    x="146"
                    y="162"
                    textAnchor="middle"
                    fontSize="27"
                    fontFamily="Georgia, serif"
                    fontWeight="700"
                    fill="#493326"
                >
                    HANGRY
                </text>

                <text
                    x="146"
                    y="193"
                    textAnchor="middle"
                    fontSize="29"
                    fontFamily="Georgia, serif"
                    fontWeight="700"
                    fill="#493326"
                >
                    BAGELS
                </text>

                <path
                    d="M84 208 H208"
                    stroke="#A67B4D"
                    strokeWidth="1.5"
                />

                <text
                    x="146"
                    y="225"
                    textAnchor="middle"
                    fontSize="11"
                    fontStyle="italic"
                    fill="#67432C"
                >
                    Freshly Baked Homemade Bagels
                </text>

            </g>


            {/* ========================================
                FOUNDER — BODY
            ======================================== */}

            <g
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* LEGS */}

                <path
                    d="M375 425
                       L370 540
                       H411
                       L430 425 Z"
                    fill={paint('skin')}
                />

                <path
                    d="M435 425
                       L444 540
                       H486
                       L483 425 Z"
                    fill={paint('skin')}
                />

                {/* DARK SHORTS */}

                <path
                    d="M380 335
                       Q421 347 474 335
                       L494 436
                       L441 443
                       L428 402
                       L416 443
                       L361 435 Z"
                    fill="#39333B"
                    stroke="#302A30"
                />

                <path
                    d="M383 349 Q429 360 474 349
                       M429 360 V403"
                    stroke="#66565A"
                    fill="none"
                />

                <circle
                    cx="429"
                    cy="352"
                    r="4"
                    fill="#A98254"
                    stroke="none"
                />

                {/* NECK */}

                <path
                    d="M410 207
                       L408 249
                       Q429 268 450 246
                       L447 207 Z"
                    fill={paint('skin')}
                />

                {/* BEIGE T-SHIRT */}

                <path
                    d="M406 235
                       Q366 239 361 280
                       L379 300
                       L380 340
                       Q428 355 477 340
                       L476 295
                       L496 281
                       Q482 239 452 235
                       Q429 259 406 235 Z"
                    fill={paint('shirt')}
                />

                <path
                    d="M406 237 Q429 267 452 237"
                    fill="none"
                    stroke="#B28D65"
                    strokeWidth="5"
                />

                <path
                    d="M384 312 Q400 324 414 320
                       M450 330 Q464 321 472 315"
                    fill="none"
                    stroke="#B28D65"
                    strokeWidth="2"
                />

                {/* HEAD */}

                <g className="roadside-founder-head">

                    <g transform="translate(428 179)">

                        <FemaleHead
                            paint={paint}
                            headband
                        />

                    </g>

                </g>

            </g>


            {/* ========================================
                FOREGROUND CUSTOMER
            ======================================== */}

            <g
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* TROUSERS */}

                <path
                    d="M610 357
                       Q650 371 692 357
                       L707 540
                       H662
                       L649 435
                       L638 540
                       H590 Z"
                    fill="#4A4241"
                />

                {/* NECK */}

                <path
                    d="M634 225
                       L633 259
                       Q651 277 671 256
                       L669 224 Z"
                    fill={paint('skin')}
                />

                {/* TOP */}

                <path
                    d="M632 247
                       Q591 250 586 294
                       L606 319
                       L603 365
                       Q650 380 698 363
                       L696 306
                       L711 290
                       Q699 251 672 247 Z"
                    fill="#C7B99A"
                />

                <path
                    d="M632 250 Q652 273 672 250"
                    fill="none"
                    stroke="#A99A7B"
                    strokeWidth="5"
                />

                {/* HEAD */}

                <g transform="translate(652 195) scale(1.04)">

                    <FemaleHead
                        paint={paint}
                        lookLeft
                    />

                </g>

                {/* SHOULDER BAG STRAP */}

                <path
                    d="M680 252 Q699 305 702 384"
                    fill="none"
                    stroke="#956541"
                    strokeWidth="8"
                />

                {/* HANDBAG */}

                <path
                    d="M686 367
                       Q711 352 734 372
                       L741 439
                       Q711 455 681 439 Z"
                    fill="#A8754E"
                    stroke="#795033"
                />

                <path
                    d="M687 384 Q712 397 735 384"
                    fill="none"
                    stroke="#795033"
                />

            </g>


            {/* ========================================
                SYNCHRONISED BAG HANDOVER
            ======================================== */}

            <g
                className="roadside-handover"
                stroke="#654330"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* FOUNDER'S SUPPORTING ARM */}

                <path
                    d="M478 278
                       Q493 311 512 304
                       L552 280
                       Q564 274 570 283
                       Q574 292 561 300
                       L519 331
                       Q493 344 472 317
                       L455 289 Z"
                    fill={paint('skin')}
                />

                {/* PAPER BAG */}

                <g transform="rotate(-12 550 277)">

                    <PaperBag
                        x={550}
                        y={277}
                        scale={1}
                    />

                </g>

                {/* FOUNDER'S FOREGROUND ARM */}

                <path
                    d="M375 281
                       Q387 332 420 334
                       Q459 326 501 294
                       L535 280
                       Q550 274 555 284
                       Q556 294 541 299
                       L512 311
                       Q461 353 420 358
                       Q375 356 365 309 Z"
                    fill={paint('skin')}
                />

                {/* CUSTOMER RECEIVING ARM */}

                <path
                    d="M596 289
                       Q581 319 570 315
                       L552 303
                       Q541 296 535 306
                       Q531 315 545 324
                       L568 341
                       Q594 353 614 320
                       L622 299 Z"
                    fill={paint('skin')}
                />

                {/* CUSTOMER'S SECOND HAND */}

                <path
                    d="M602 313
                       Q581 302 565 295
                       Q554 288 550 296
                       Q546 305 559 311
                       L583 330
                       Q598 339 607 329 Z"
                    fill={paint('skin')}
                />

                {/* FINGER DETAILS */}

                <path
                    d="M535 283 L544 287
                       M540 305 L550 312
                       M553 297 L562 303"
                    fill="none"
                    stroke="#AA714B"
                    strokeWidth="1.8"
                />

            </g>


            {/* ========================================
                PRICE BOARD
            ======================================== */}

            <g transform="rotate(-10 136 471)">

                <path
                    d="M66 423
                       H201
                       L217 540
                       H49 Z"
                    fill="#BC8650"
                    stroke="#875A34"
                    strokeWidth="4"
                />

                <path
                    d="M77 434
                       H190
                       L203 540
                       H63 Z"
                    fill="#3E3932"
                />

                <text
                    x="134"
                    y="467"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                    fontSize="21"
                    fill="#F4E5C9"
                >
                    Plain Bagel
                </text>

                <path
                    d="M90 478 Q134 473 177 478"
                    fill="none"
                    stroke="#E9D6B5"
                    strokeWidth="2"
                />

                <text
                    x="134"
                    y="514"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontSize="29"
                    fill="#F4E5C9"
                >
                    150/=
                </text>

            </g>

        </svg>
    );
}

export default RoadsideIllustration;