import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';
import '../styles/CertifiedBagellersIllustration.css';

function CertifiedBagellersIllustration() {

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

                // FEMALE CHARACTER

                gsap.to(select('.certified-female-head'), {
                    rotation: -2,
                    svgOrigin: '284 203',
                    duration: 2.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // MALE CHARACTER

                gsap.to(select('.certified-male-head'), {
                    rotation: 1.5,
                    svgOrigin: '700 169',
                    duration: 3.2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // SUBTLE BODY MOVEMENT

                gsap.to(select('.certified-female-body'), {
                    y: -1.5,
                    duration: 2.6,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                gsap.to(select('.certified-male-body'), {
                    y: -1.5,
                    duration: 3,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // HANGING BUSINESS SIGN

                gsap.to(select('.certified-sign'), {
                    rotation: 1.8,
                    svgOrigin: '480 103',
                    duration: 3.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

                // MOVING TREE LEAVES

                gsap.to(select('.certified-leaf'), {
                    rotation: 5,
                    transformOrigin: '50% 0%',
                    duration: 3,
                    repeat: -1,
                    yoyo: true,
                    stagger: {
                        each: 0.12,
                        from: 'random',
                    },
                    ease: 'sine.inOut',
                });

                // SUNLIGHT

                gsap.to(select('.certified-sunlight'), {
                    opacity: 0.15,
                    duration: 4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                });

            }
        );

        return () => mm.revert();

    }, []);

    // ========================================
    // REUSABLE BAGEL
    // ========================================

    const Bagel = ({
        x,
        y,
        scale = 1,
        rotation = 0,
        seeded = false,
    }) => (

        <g
            transform={`
                translate(${x} ${y})
                rotate(${rotation})
                scale(${scale})
            `}
        >

            <ellipse
                cy="7"
                rx="31"
                ry="17"
                fill="#302219"
                opacity="0.15"
            />

            <path
                d="
                    M-31 0
                    a31 19 0 1 0 62 0
                    a31 19 0 1 0 -62 0

                    M-10 0
                    a10 6 0 1 1 20 0
                    a10 6 0 1 1 -20 0
                "
                fillRule="evenodd"
                fill={paint('bagel')}
                stroke="#995D30"
                strokeWidth="2"
            />

            <path
                d="M-23 -8 Q-12 -17 2 -15"
                fill="none"
                stroke="#F6CE89"
                strokeWidth="3"
                strokeLinecap="round"
            />

            {seeded && Array.from(
                { length: 20 },
                (_, index) => {

                    const angle =
                        index * Math.PI * 2 / 20;

                    return (

                        <ellipse
                            key={index}
                            cx={Math.cos(angle) * 22}
                            cy={Math.sin(angle) * 13}
                            rx="1.7"
                            ry="0.9"
                            fill={
                                index % 3 === 0
                                    ? '#4B3828'
                                    : '#F8E1AF'
                            }
                        />

                    );

                }
            )}

        </g>

    );

    // ========================================
    // REUSABLE EYES
    // ========================================

    const Eye = ({
        x,
        y,
        name,
        direction = 0,
    }) => {

        const eyePath = `
            M${x - 13} ${y}
            Q${x} ${y - 13} ${x + 13} ${y}
            Q${x} ${y + 11} ${x - 13} ${y}
            Z
        `;

        return (

            <g>

                <defs>

                    <clipPath id={`${uid}-${name}`}>

                        <path d={eyePath} />

                    </clipPath>

                </defs>

                <path
                    d={eyePath}
                    fill="#FFF6E7"
                    stroke="none"
                />

                <g clipPath={paint(name)}>

                    <circle
                        cx={x + direction}
                        cy={y + 1}
                        r="7"
                        fill="#35231E"
                        stroke="none"
                    />

                    <circle
                        cx={x + direction - 2}
                        cy={y - 2}
                        r="2"
                        fill="#FFFFFF"
                        stroke="none"
                    />

                </g>

                <path
                    d={`
                        M${x - 13} ${y}
                        Q${x} ${y - 13} ${x + 13} ${y}
                    `}
                    fill="none"
                    stroke="#493024"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />

            </g>

        );

    };

    // ========================================
    // MAIN SVG
    // ========================================

    return (

        <svg
            ref={svgRef}
            className="certified-illustration"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="The Hangry Bagels couple proudly standing beside their roadside bagel pop-up"
        >

            <defs>

                {/* SKY */}

                <linearGradient
                    id={`${uid}-sky`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                >

                    <stop offset="0%" stopColor="#DCE8CB" />
                    <stop offset="100%" stopColor="#F6DCA6" />

                </linearGradient>

                {/* ROAD */}

                <linearGradient
                    id={`${uid}-road`}
                    x2="0"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#C9B49C" />
                    <stop offset="100%" stopColor="#A78B78" />

                </linearGradient>

                {/* CAR */}

                <linearGradient
                    id={`${uid}-car`}
                    x2="0.3"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#AD5550" />
                    <stop offset="45%" stopColor="#81383D" />
                    <stop offset="100%" stopColor="#50252E" />

                </linearGradient>

                {/* CAR BOOT */}

                <linearGradient
                    id={`${uid}-boot`}
                    x2="0"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#4C3030" />
                    <stop offset="100%" stopColor="#211C1C" />

                </linearGradient>

                {/* SKIN */}

                <linearGradient
                    id={`${uid}-skin`}
                    x2="0.8"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#E6B17E" />
                    <stop offset="100%" stopColor="#C48758" />

                </linearGradient>

                {/* BEIGE SHIRT */}

                <linearGradient
                    id={`${uid}-shirt`}
                    x2="0.6"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#F1D4AA" />
                    <stop offset="100%" stopColor="#D0A477" />

                </linearGradient>

                {/* NAVY SHORTS */}

                <linearGradient
                    id={`${uid}-shorts`}
                    x2="0.7"
                    y2="1"
                >

                    <stop offset="0%" stopColor="#465367" />
                    <stop offset="100%" stopColor="#252B3B" />

                </linearGradient>

                {/* HAIR */}

                <radialGradient id={`${uid}-hair`}>

                    <stop offset="0%" stopColor="#654331" />
                    <stop offset="100%" stopColor="#35231E" />

                </radialGradient>

                {/* BAGEL */}

                <radialGradient
                    id={`${uid}-bagel`}
                    cx="35%"
                    cy="25%"
                    r="85%"
                >

                    <stop offset="0%" stopColor="#F0BC70" />
                    <stop offset="60%" stopColor="#C58442" />
                    <stop offset="100%" stopColor="#8F5027" />

                </radialGradient>

                {/* SUNLIGHT */}

                <radialGradient id={`${uid}-light`}>

                    <stop
                        offset="0%"
                        stopColor="#FFF2B8"
                        stopOpacity="0.9"
                    />

                    <stop
                        offset="100%"
                        stopColor="#FFF2B8"
                        stopOpacity="0"
                    />

                </radialGradient>

                {/* TRANSPARENT CONTAINERS */}

                <linearGradient
                    id={`${uid}-plastic`}
                    x2="0"
                    y2="1"
                >

                    <stop
                        offset="0%"
                        stopColor="#F4E9DB"
                        stopOpacity="0.5"
                    />

                    <stop
                        offset="100%"
                        stopColor="#B9B9B1"
                        stopOpacity="0.18"
                    />

                </linearGradient>

            </defs>

            {/* ========================================
                BACKGROUND
            ======================================== */}

            <rect
                width="960"
                height="540"
                fill={paint('sky')}
            />

            {/* DISTANT TREES */}

            {Array.from({ length: 25 }, (_, index) => (

                <g key={index}>

                    <rect
                        x={index * 41 - 10}
                        y="105"
                        width={7 + index % 4 * 3}
                        height="230"
                        fill="#8C8D61"
                        opacity="0.55"
                    />

                    <circle
                        cx={index * 41}
                        cy={85 + (index * 37) % 105}
                        r={45 + index % 4 * 10}
                        fill={[
                            '#83965D',
                            '#A2B477',
                            '#B9C68A',
                            '#71865C',
                            '#D0D69A',
                        ][index % 5]}
                    />

                </g>

            ))}

            {/* GRASS */}

            <path
                d="
                    M0 295
                    Q180 268 350 310
                    Q650 275 960 303
                    V540 H0 Z
                "
                fill="#8C9E63"
            />

            {/* ROAD */}

            <path
                d="
                    M410 290
                    L960 285
                    V540
                    H0
                    Z
                "
                fill={paint('road')}
            />

            {/* PAVEMENT */}

            <g
                stroke="#887465"
                strokeWidth="1.5"
                opacity="0.35"
            >

                {Array.from({ length: 11 }, (_, index) => (

                    <path
                        key={index}
                        d={`
                            M${400 + index * 48} 290
                            L${-180 + index * 145} 540
                        `}
                        fill="none"
                    />

                ))}

                {[310, 335, 365, 405, 455, 515].map((y) => (

                    <path
                        key={y}
                        d={`M0 ${y} H960`}
                    />

                ))}

            </g>

            {/* ========================================
                LARGE FOREGROUND TREES
            ======================================== */}

            <g fill="#76563A">

                <path
                    d="
                        M0 0 H67
                        Q50 100 91 176
                        Q120 229 70 335
                        L35 355
                        Q65 230 32 178
                        L0 110 Z
                    "
                />

                <path
                    d="
                        M960 0 H895
                        Q925 100 883 170
                        Q865 245 913 323
                        L960 340 Z
                    "
                />

            </g>

            {/* TREE BARK */}

            <g
                stroke="#A17C50"
                strokeWidth="5"
                fill="none"
                opacity="0.65"
            >

                <path d="M26 0 Q18 100 52 180 Q79 240 48 315" />

                <path d="M928 0 Q950 120 912 180 Q892 245 939 310" />

            </g>

            {/* TREE CANOPY */}

            {Array.from({ length: 42 }, (_, index) => (

                <ellipse
                    key={index}
                    cx={(index * 79) % 1000 - 20}
                    cy={(index * 31) % 100 - 25}
                    rx={48 + index % 4 * 12}
                    ry={28 + index % 3 * 12}
                    fill={[
                        '#526B40',
                        '#71874B',
                        '#879B51',
                        '#A4B461',
                        '#657C43',
                    ][index % 5]}
                />

            ))}

            {/* ANIMATED LEAVES */}

            {Array.from({ length: 32 }, (_, index) => {

                const x = (index * 89) % 960;
                const y = 8 + (index * 47) % 105;

                return (

                    <g
                        key={index}
                        transform={`translate(${x} ${y})`}
                    >

                        <g className="certified-leaf">

                            <ellipse
                                rx="8"
                                ry="17"
                                transform={`rotate(${index % 2 ? 35 : -35})`}
                                fill={
                                    index % 2
                                        ? '#B9C66E'
                                        : '#8EA652'
                                }
                            />

                        </g>

                    </g>

                );

            })}

            {/* SUNLIGHT */}

            <g
                className="certified-sunlight"
                opacity="0.4"
            >

                <ellipse
                    cx="820"
                    cy="110"
                    rx="240"
                    ry="200"
                    fill={paint('light')}
                />

                {Array.from({ length: 12 }, (_, index) => (

                    <ellipse
                        key={index}
                        cx={(index * 137) % 960}
                        cy={350 + (index * 43) % 190}
                        rx={25 + index % 4 * 12}
                        ry="12"
                        fill="#FFE6A0"
                        opacity="0.5"
                        transform={`
                            rotate(-15
                            ${(index * 137) % 960}
                            ${350 + (index * 43) % 190})
                        `}
                    />

                ))}

            </g>

            {/* ========================================
                CAR SHADOW
            ======================================== */}

            <ellipse
                cx="485"
                cy="514"
                rx="325"
                ry="35"
                fill="#302219"
                opacity="0.2"
            />

            {/* ========================================
                MAROON CAR
            ======================================== */}

            <g
                stroke="#50252E"
                strokeWidth="4"
                strokeLinejoin="round"
            >

                {/* REAR TYRES */}

                <rect
                    x="203"
                    y="430"
                    width="73"
                    height="105"
                    rx="22"
                    fill="#302B2A"
                />

                <rect
                    x="686"
                    y="430"
                    width="73"
                    height="105"
                    rx="22"
                    fill="#302B2A"
                />

                {/* CAR BODY */}

                <path
                    d="
                        M221 202
                        Q235 164 296 151
                        H666
                        Q727 163 741 202
                        L788 430
                        Q802 485 765 516
                        H198
                        Q161 485 176 430 Z
                    "
                    fill={paint('car')}
                />

                {/* OPEN BOOT INTERIOR */}

                <path
                    d="
                        M256 188
                        Q270 160 310 160
                        H650
                        Q692 160 707 188
                        L730 382
                        H233 Z
                    "
                    fill={paint('boot')}
                />

                {/* OPEN BOOT LID */}

                <path
                    d="
                        M241 176
                        L218 94
                        Q224 54 290 51
                        H672
                        Q738 54 744 94
                        L720 176
                        Q480 132 241 176 Z
                    "
                    fill={paint('car')}
                />

                <path
                    d="
                        M248 155
                        L236 96
                        Q245 75 300 74
                        H660
                        Q715 75 726 96
                        L712 155
                        Q480 113 248 155 Z
                    "
                    fill="#452A2A"
                />

                {/* BOOT LID DETAILS */}

                <path
                    d="M275 63 H684"
                    stroke="#E1B1A1"
                    strokeWidth="6"
                    strokeLinecap="round"
                />

                <path
                    d="M260 107 Q480 85 704 107"
                    stroke="#743B3D"
                    strokeWidth="7"
                    fill="none"
                />

                {/* BOOT SUPPORTS */}

                <path
                    d="M246 123 L263 277 M716 123 L699 277"
                    stroke="#302B2A"
                    strokeWidth="6"
                    strokeLinecap="round"
                />

                {/* BOOT FLOOR */}

                <path
                    d="M233 368 H730 L750 402 H213 Z"
                    fill="#58443B"
                />

                {/* REAR LIGHTS */}

                {[191, 720].map((x) => (

                    <g key={x}>

                        <rect
                            x={x}
                            y="335"
                            width="50"
                            height="98"
                            rx="12"
                            fill="#C64D42"
                        />

                        <rect
                            x={x + 5}
                            y="360"
                            width="40"
                            height="18"
                            rx="4"
                            fill="#F4CE9D"
                            stroke="none"
                        />

                        <rect
                            x={x + 5}
                            y="386"
                            width="40"
                            height="30"
                            rx="4"
                            fill="#E77A5A"
                            stroke="none"
                        />

                    </g>

                ))}

                {/* REAR BUMPER */}

                <path
                    d="
                        M181 469
                        Q480 494 783 469
                        L765 516
                        H198 Z
                    "
                    fill="#623039"
                />

                {/* REFLECTIONS */}

                <path
                    d="M260 424 Q480 441 705 424"
                    fill="none"
                    stroke="#C87870"
                    strokeWidth="5"
                    strokeLinecap="round"
                />

                <path
                    d="M290 486 H672"
                    fill="none"
                    stroke="#A85552"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

            </g>

            {/* ========================================
                BAGEL CONTAINERS
            ======================================== */}

            {[337, 486].map((x, containerIndex) => (

                <g
                    key={x}
                    transform={`translate(${x} 278)`}
                >

                    {/* CONTAINER BACK */}

                    <rect
                        width="143"
                        height="106"
                        rx="9"
                        fill="#D5C7B7"
                        opacity="0.35"
                    />

                    {/* BAGELS INSIDE */}

                    <Bagel
                        x={40}
                        y={53}
                        scale={0.85}
                        rotation={-20}
                        seeded={containerIndex === 0}
                    />

                    <Bagel
                        x={102}
                        y={49}
                        scale={0.85}
                        rotation={25}
                        seeded={containerIndex === 0}
                    />

                    <Bagel
                        x={38}
                        y={84}
                        scale={0.9}
                        seeded
                    />

                    <Bagel
                        x={99}
                        y={84}
                        scale={0.9}
                        rotation={-15}
                    />

                    {/* TRANSPARENT FRONT */}

                    <path
                        d="M3 10 H140 L134 106 H9 Z"
                        fill={paint('plastic')}
                        stroke="#D9CFC4"
                        strokeWidth="2.5"
                    />

                    {/* LID */}

                    <rect
                        x="-4"
                        y="-5"
                        width="151"
                        height="17"
                        rx="5"
                        fill="#D9D3CA"
                        fillOpacity="0.7"
                        stroke="#E6DED1"
                        strokeWidth="2"
                    />

                    {/* CONTAINER HIGHLIGHT */}

                    <path
                        d="M15 25 V88"
                        stroke="#FFF5E6"
                        strokeWidth="3"
                        opacity="0.5"
                        strokeLinecap="round"
                    />

                </g>

            ))}

            {/* ========================================
                HANGING BRAND SIGN
            ======================================== */}

            <g className="certified-sign">

                {/* HANGING CORDS */}

                <path
                    d="
                        M392 102 L369 162
                        M568 102 L591 162
                    "
                    fill="none"
                    stroke="#BD8C56"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

                {/* SIGN */}

                <rect
                    x="350"
                    y="150"
                    width="260"
                    height="119"
                    rx="3"
                    fill="#F1D3A6"
                    stroke="#9D744E"
                    strokeWidth="2.5"
                />

                {/* CHEF HAT */}

                <g
                    transform="translate(480 171)"
                    stroke="#805536"
                    strokeWidth="1.8"
                    fill="none"
                >

                    <path
                        d="
                            M-12 12
                            V4
                            Q-23 -3 -15 -12
                            Q-10 -18 -4 -13
                            Q0 -24 9 -15
                            Q22 -17 22 -5
                            Q22 2 13 5
                            V12 Z
                        "
                    />

                    <path d="M-12 8 H13" />

                </g>

                <text
                    x="480"
                    y="207"
                    textAnchor="middle"
                    fontFamily="'Lilita One', sans-serif"
                    fontSize="27"
                    fill="#654330"
                >
                    HANGRY BAGELS
                </text>

                <text
                    x="480"
                    y="230"
                    textAnchor="middle"
                    fontFamily="'Bricolage Grotesque', sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    fill="#805536"
                >
                    Freshly Baked Homemade Bagels
                </text>

                <path
                    d="M407 245 H553"
                    stroke="#9D744E"
                    strokeWidth="1.5"
                />

            </g>

            {/* ========================================
                CHECKERED CLOTH
            ======================================== */}

            <g>

                <path
                    d="
                        M405 382
                        L514 378
                        L501 470
                        L397 448 Z
                    "
                    fill="#FFF1D4"
                    stroke="#C5A581"
                    strokeWidth="2"
                />

                <g
                    stroke="#D6AE78"
                    strokeWidth="5"
                    opacity="0.8"
                    fill="none"
                >

                    <path
                        d="
                            M425 382 L416 452
                            M451 381 L442 457
                            M477 380 L468 463
                            M500 379 L492 468
                        "
                    />

                    <path
                        d="
                            M402 401 L511 403
                            M400 425 L507 429
                            M398 444 L503 451
                        "
                    />

                </g>

            </g>

            {/* ========================================
                FEMALE CHARACTER
            ======================================== */}

            <g
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* LEGS */}

                <path
                    d="
                        M213 447
                        L266 449
                        L259 540
                        H203 Z
                    "
                    fill={paint('skin')}
                />

                <path
                    d="
                        M279 447
                        L333 444
                        L349 540
                        H291 Z
                    "
                    fill={paint('skin')}
                />

                <g className="certified-female-body">

                    {/* NAVY SHORTS */}

                    <path
                        d="
                            M222 335
                            Q270 347 322 333
                            Q345 386 351 467
                            Q320 482 279 471
                            L271 412
                            L264 472
                            Q228 484 192 467
                            Q199 392 222 335 Z
                        "
                        fill={paint('shorts')}
                        stroke="#303544"
                    />

                    {/* WAISTBAND */}

                    <path
                        d="M219 346 Q270 360 327 344"
                        fill="none"
                        stroke="#596072"
                        strokeWidth="6"
                    />

                    {/* POCKETS */}

                    <path
                        d="
                            M225 371 L258 377 L254 414
                            L220 409 Z

                            M290 376 L323 369 L329 408
                            L294 414 Z
                        "
                        fill="#3D4556"
                        stroke="#626777"
                        strokeWidth="2"
                    />

                    {/* NECK */}

                    <path
                        d="
                            M260 176
                            L255 215
                            Q280 234 306 213
                            L302 173 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* T-SHIRT */}

                    <path
                        d="
                            M252 204
                            Q216 202 195 233
                            L183 280
                            L219 295
                            L225 343
                            Q275 362 328 341
                            L333 286
                            L367 272
                            L348 229
                            Q328 205 304 204
                            Q280 226 252 204 Z
                        "
                        fill={paint('shirt')}
                    />

                    {/* COLLAR */}

                    <path
                        d="M249 205 Q279 235 308 205"
                        stroke="#B88B60"
                        strokeWidth="7"
                        fill="none"
                    />

                    {/* LEFT ARM */}

                    <path
                        d="
                            M190 281
                            L219 293
                            L220 344
                            Q229 376 217 398
                            Q201 408 195 387
                            L183 329 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* RIGHT ARM */}

                    <path
                        d="
                            M333 286
                            L361 275
                            Q370 330 353 380
                            L338 406
                            Q325 413 320 400
                            L332 360 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* SHIRT FOLDS */}

                    <path
                        d="
                            M227 314 Q237 330 260 334
                            M319 308 Q310 330 292 336
                        "
                        stroke="#B88B60"
                        strokeWidth="2.5"
                        fill="none"
                    />

                    {/* CERTIFIED BAGELER SHIRT TEXT */}

                    <g
                        stroke="none"
                        fill="#654330"
                        textAnchor="middle"
                        transform="rotate(-5 274 275)"
                    >

                        <text
                            x="274"
                            y="264"
                            fontSize="17"
                            fontFamily="Georgia, serif"
                            fontStyle="italic"
                        >
                            Certified
                        </text>

                        <text
                            x="274"
                            y="284"
                            fontSize="17"
                            fontFamily="Georgia, serif"
                            fontStyle="italic"
                        >
                            Bageler
                        </text>

                        {/* SMALL WHEAT DETAIL */}

                        <path
                            d="M254 306 Q273 294 294 304"
                            fill="none"
                            stroke="#654330"
                            strokeWidth="1.5"
                        />

                        {[0, 1, 2, 3].map((index) => (

                            <g key={index}>

                                <ellipse
                                    cx={258 + index * 10}
                                    cy={298}
                                    rx="3"
                                    ry="7"
                                    transform={`
                                        rotate(-35
                                        ${258 + index * 10}
                                        298)
                                    `}
                                />

                            </g>

                        ))}

                    </g>

                </g>

                {/* FEMALE HEAD */}

                <g className="certified-female-head">

                    {/* CURLY BACK HAIR */}

                    <path
                        d="
                            M222 166
                            Q196 148 210 119
                            Q190 97 214 77
                            Q205 48 235 43
                            Q246 20 274 34
                            Q302 16 325 40
                            Q354 36 363 66
                            Q384 87 366 111
                            Q383 138 357 157
                            Q363 187 337 200
                            Q320 225 287 211
                            Q259 228 236 208
                            Q209 208 211 185 Z
                        "
                        fill={paint('hair')}
                        stroke="#35231E"
                    />

                    {/* CURL TEXTURE */}

                    {[
                        [226, 78, 14],
                        [216, 116, 15],
                        [229, 170, 17],
                        [244, 194, 15],
                        [334, 60, 14],
                        [350, 88, 15],
                        [346, 163, 13],
                    ].map(([x, y, r], index) => (

                        <circle
                            key={index}
                            cx={x}
                            cy={y}
                            r={r}
                            fill="none"
                            stroke="#80583D"
                            strokeWidth="2"
                            opacity="0.7"
                        />

                    ))}

                    {/* EAR */}

                    <ellipse
                        cx="247"
                        cy="142"
                        rx="13"
                        ry="19"
                        fill={paint('skin')}
                    />

                    {/* FACE */}

                    <path
                        d="
                            M251 90
                            Q278 56 317 70
                            Q350 80 354 116
                            L349 151
                            Q342 183 312 196
                            Q278 198 258 171
                            L248 133 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* FRONT HAIR */}

                    <path
                        d="
                            M244 119
                            Q231 80 258 58
                            Q281 37 312 53
                            Q345 49 355 80
                            Q365 98 352 117
                            Q342 91 318 82
                            Q294 79 282 66
                            Q273 93 244 119 Z
                        "
                        fill={paint('hair')}
                        stroke="#35231E"
                    />

                    {/* BLUE HEADBAND */}

                    <path
                        d="
                            M236 139
                            Q215 103 236 65
                            Q252 42 282 38
                            L293 51
                            Q257 60 246 90
                            Q235 115 249 136 Z
                        "
                        fill="#34486B"
                        stroke="#29364F"
                        strokeWidth="2.5"
                    />

                    {/* HEADBAND PATTERN */}

                    {[
                        [242, 75],
                        [232, 95],
                        [234, 119],
                        [260, 52],
                        [276, 46],
                    ].map(([x, y], index) => (

                        <g
                            key={index}
                            fill="#D6AE78"
                            stroke="none"
                        >

                            <ellipse
                                cx={x}
                                cy={y - 4}
                                rx="2.5"
                                ry="5"
                            />

                            <ellipse
                                cx={x - 4}
                                cy={y}
                                rx="5"
                                ry="2.5"
                            />

                            <ellipse
                                cx={x + 4}
                                cy={y}
                                rx="5"
                                ry="2.5"
                            />

                            <ellipse
                                cx={x}
                                cy={y + 4}
                                rx="2.5"
                                ry="5"
                            />

                        </g>

                    ))}

                    {/* EYEBROWS */}

                    <path
                        d="
                            M267 111 Q279 103 291 110
                            M315 108 Q327 100 339 108
                        "
                        fill="none"
                        stroke="#493024"
                        strokeWidth="3.5"
                    />

                    {/* EYES */}

                    <Eye
                        x={279}
                        y={124}
                        name="female-eye-left"
                        direction={2}
                    />

                    <Eye
                        x={327}
                        y={121}
                        name="female-eye-right"
                        direction={2}
                    />

                    {/* NOSE */}

                    <path
                        d="M305 125 Q312 140 305 144 L299 144"
                        fill="none"
                        stroke="#A76C48"
                        strokeWidth="2.5"
                    />

                    {/* CHEEKS */}

                    <ellipse
                        cx="270"
                        cy="150"
                        rx="11"
                        ry="5"
                        fill="#D68E77"
                        opacity="0.45"
                        stroke="none"
                    />

                    <ellipse
                        cx="335"
                        cy="147"
                        rx="10"
                        ry="5"
                        fill="#D68E77"
                        opacity="0.45"
                        stroke="none"
                    />

                    {/* SMILE */}

                    <path
                        d="M285 163 Q307 177 330 158"
                        fill="none"
                        stroke="#854D3B"
                        strokeWidth="3"
                    />

                    <path
                        d="M300 178 Q310 180 318 175"
                        fill="none"
                        stroke="#B87958"
                        strokeWidth="1.8"
                    />

                    {/* EARRING */}

                    <circle
                        cx="247"
                        cy="154"
                        r="3"
                        fill="#F1D3A6"
                        stroke="#A77A4D"
                        strokeWidth="1"
                    />

                </g>

            </g>

            {/* ========================================
                MALE CHARACTER
            ======================================== */}

            <g
                stroke="#654330"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* LEGS */}

                <path
                    d="M643 460 H696 L690 540 H636 Z"
                    fill={paint('skin')}
                />

                <path
                    d="M711 460 H765 L779 540 H722 Z"
                    fill={paint('skin')}
                />

                <g className="certified-male-body">

                    {/* NAVY SHORTS */}

                    <path
                        d="
                            M634 337
                            Q700 351 766 337
                            L792 470
                            Q753 485 714 472
                            L702 407
                            L694 473
                            Q656 484 615 469 Z
                        "
                        fill={paint('shorts')}
                        stroke="#303544"
                    />

                    {/* SHORTS DETAILS */}

                    <path
                        d="
                            M635 350 Q700 363 767 350
                            M701 358 V407
                            M754 369 L774 405
                        "
                        stroke="#626777"
                        strokeWidth="2.5"
                        fill="none"
                    />

                    {/* NECK */}

                    <path
                        d="
                            M678 147
                            L674 188
                            Q700 211 729 187
                            L725 145 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* T-SHIRT */}

                    <path
                        d="
                            M673 177
                            Q622 177 600 212
                            L577 267
                            L619 286
                            L629 341
                            Q699 363 773 341
                            L780 281
                            L822 260
                            L799 212
                            Q777 180 729 177
                            Q702 199 673 177 Z
                        "
                        fill={paint('shirt')}
                    />

                    {/* COLLAR */}

                    <path
                        d="M669 179 Q701 209 733 179"
                        stroke="#B88B60"
                        strokeWidth="8"
                        fill="none"
                    />

                    {/* LEFT ARM */}

                    <path
                        d="
                            M585 270
                            L619 285
                            L621 362
                            L616 416
                            Q611 438 598 434
                            Q582 431 584 411
                            L578 350 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* WATCH */}

                    <rect
                        x="584"
                        y="385"
                        width="34"
                        height="12"
                        rx="4"
                        fill="#A7A7A1"
                        stroke="#777C73"
                        strokeWidth="2"
                    />

                    <circle
                        cx="600"
                        cy="391"
                        r="10"
                        fill="#E2E0D7"
                        stroke="#777C73"
                        strokeWidth="2"
                    />

                    <path
                        d="M600 384 V391 L604 394"
                        stroke="#654330"
                        strokeWidth="1.5"
                        fill="none"
                    />

                    {/* RIGHT ARM — HAND IN POCKET */}

                    <path
                        d="
                            M780 281
                            L815 263
                            Q833 308 814 344
                            L780 397
                            Q768 406 756 393
                            L783 334 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* POCKET OPENING */}

                    <path
                        d="M755 376 L780 397"
                        fill="none"
                        stroke="#303544"
                        strokeWidth="4"
                    />

                    {/* SHIRT FOLDS */}

                    <path
                        d="
                            M637 313 Q659 336 687 337
                            M761 303 Q748 327 724 338
                        "
                        stroke="#B88B60"
                        strokeWidth="2.5"
                        fill="none"
                    />

                    {/* BRAND LOGO */}

                    <g
                        fill="#654330"
                        stroke="none"
                        textAnchor="middle"
                        fontFamily="'Bricolage Grotesque', sans-serif"
                        fontSize="10"
                        fontWeight="700"
                    >

                        <text x="748" y="239">
                            HANGRY
                        </text>

                        <text x="748" y="250">
                            BAGELS
                        </text>

                    </g>

                </g>

                {/* MALE HEAD */}

                <g className="certified-male-head">

                    {/* BACK HAIR */}

                    <path
                        d="
                            M637 94
                            Q619 73 635 52
                            Q628 27 655 21
                            Q668 0 693 15
                            Q714 -3 735 15
                            Q764 10 773 36
                            Q795 49 783 73
                            Q795 96 770 113
                            L648 119 Z
                        "
                        fill={paint('hair')}
                        stroke="#35231E"
                    />

                    {/* EARS */}

                    <ellipse
                        cx="644"
                        cy="111"
                        rx="13"
                        ry="19"
                        fill={paint('skin')}
                    />

                    <ellipse
                        cx="758"
                        cy="111"
                        rx="13"
                        ry="19"
                        fill={paint('skin')}
                    />

                    {/* FACE */}

                    <path
                        d="
                            M649 67
                            Q700 37 752 68
                            L757 117
                            Q752 153 728 169
                            Q702 185 675 166
                            Q650 149 646 115 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* CURLY FRONT HAIR */}

                    {[
                        [649, 57, 18],
                        [667, 42, 21],
                        [690, 36, 22],
                        [716, 35, 21],
                        [741, 42, 21],
                        [759, 58, 18],
                        [640, 78, 14],
                        [767, 80, 14],
                    ].map(([x, y, r], index) => (

                        <g key={index}>

                            <circle
                                cx={x}
                                cy={y}
                                r={r}
                                fill={paint('hair')}
                                stroke="#35231E"
                                strokeWidth="2.5"
                            />

                            <path
                                d={`
                                    M${x - r * 0.5} ${y}
                                    Q${x} ${y - r}
                                    ${x + r * 0.5} ${y - 2}
                                `}
                                stroke="#80583D"
                                strokeWidth="2"
                                fill="none"
                                opacity="0.75"
                            />

                        </g>

                    ))}

                    {/* EYEBROWS */}

                    <path
                        d="
                            M659 87 Q673 79 686 86
                            M716 86 Q730 78 743 86
                        "
                        fill="none"
                        stroke="#493024"
                        strokeWidth="3.5"
                    />

                    {/* EYES */}

                    <Eye
                        x={673}
                        y={101}
                        name="male-eye-left"
                    />

                    <Eye
                        x={730}
                        y={101}
                        name="male-eye-right"
                    />

                    {/* GLASSES */}

                    <g
                        fill="none"
                        stroke="#3B302B"
                        strokeWidth="3.5"
                    >

                        <rect
                            x="651"
                            y="89"
                            width="44"
                            height="31"
                            rx="10"
                        />

                        <rect
                            x="708"
                            y="89"
                            width="44"
                            height="31"
                            rx="10"
                        />

                        <path
                            d="
                                M695 99 Q701 94 708 99
                                M651 96 L640 92
                                M752 96 L763 92
                            "
                        />

                    </g>

                    {/* NOSE */}

                    <path
                        d="M700 104 Q692 125 700 128 L707 126"
                        stroke="#A76C48"
                        strokeWidth="2.5"
                        fill="none"
                    />

                    {/* SMILE */}

                    <path
                        d="M678 143 Q701 156 725 140"
                        fill="none"
                        stroke="#854D3B"
                        strokeWidth="3"
                    />

                    <path
                        d="M692 159 Q702 162 712 157"
                        fill="none"
                        stroke="#B87958"
                        strokeWidth="1.8"
                    />

                </g>

            </g>

            {/* ========================================
                ROADSIDE CHALKBOARD
            ======================================== */}

            <g transform="translate(60 394) rotate(7)">

                {/* STAND */}

                <path
                    d="M105 25 L145 158"
                    stroke="#805536"
                    strokeWidth="9"
                    strokeLinecap="round"
                />

                {/* WOODEN FRAME */}

                <rect
                    width="143"
                    height="163"
                    rx="3"
                    fill="#C99B61"
                    stroke="#805536"
                    strokeWidth="3"
                />

                {/* CHALKBOARD */}

                <rect
                    x="10"
                    y="10"
                    width="123"
                    height="143"
                    fill="#3C3D35"
                    stroke="#805536"
                    strokeWidth="2"
                />

                <g
                    fill="#F5E4C8"
                    textAnchor="middle"
                    fontFamily="Georgia, serif"
                    fontStyle="italic"
                >

                    <text
                        x="71"
                        y="42"
                        fontSize="19"
                    >
                        Plain Bagel
                    </text>

                    <text
                        x="71"
                        y="85"
                        fontSize="30"
                    >
                        150/=
                    </text>

                </g>

                <path
                    d="M31 55 H112"
                    stroke="#F5E4C8"
                    strokeWidth="1.5"
                />

                {/* CHALK BAGEL DRAWING */}

                <g
                    transform="translate(71 118)"
                    fill="none"
                    stroke="#F5E4C8"
                    strokeWidth="1.5"
                >

                    <ellipse rx="25" ry="14" />

                    <ellipse rx="8" ry="5" />

                    {Array.from({ length: 12 }, (_, index) => (

                        <circle
                            key={index}
                            cx={
                                Math.cos(index * Math.PI / 6) * 17
                            }
                            cy={
                                Math.sin(index * Math.PI / 6) * 9
                            }
                            r="0.8"
                            fill="#F5E4C8"
                        />

                    ))}

                </g>

            </g>

        </svg>

    );

}

export default CertifiedBagellersIllustration;