
import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';
import '../styles/MonkeyMascot.css';

function MonkeyMascot() {
    const mascotRef = useRef(null);
    const uid = useId().replace(/:/g, '');

    const paint = (name) => `url(#${uid}-${name})`;

    // ========================================
    // GSAP ANIMATIONS
    // ========================================

    useLayoutEffect(() => {
        const container = mascotRef.current;

        if (!container) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (reducedMotion) return;

        const ctx = gsap.context(() => {

            const head = container.querySelector('.monkey-head');
            const tail = container.querySelector('.monkey-tail');
            const torso = container.querySelector('.monkey-torso');

            const leftLeg = container.querySelector('.monkey-left-leg');
            const rightLeg = container.querySelector('.monkey-right-leg');

            const leftArm = container.querySelector('.monkey-left-arm');
            const rightArm = container.querySelector('.monkey-right-arm');

            // ========================================
            // TRANSFORM ORIGINS
            // ========================================

            gsap.set(head, {
                svgOrigin: '300 350',
            });

            gsap.set(torso, {
                svgOrigin: '300 330',
            });

            gsap.set(tail, {
                svgOrigin: '358 486',
            });

            gsap.set(leftLeg, {
                svgOrigin: '254 470',
            });

            gsap.set(rightLeg, {
                svgOrigin: '346 470',
            });

            gsap.set(leftArm, {
                svgOrigin: '185 94',
            });

            gsap.set(rightArm, {
                svgOrigin: '415 94',
            });

            // ========================================
            // GENTLE BODY SWAY
            // ========================================

            const bodySway = gsap.timeline({
                repeat: -1,
                yoyo: true,
                defaults: {
                    duration: 2.8,
                    ease: 'sine.inOut',
                },
            });

            bodySway.fromTo(
                [head, torso, tail, leftLeg, rightLeg],
                {
                    x: -7,
                },
                {
                    x: 7,
                },
                0
            );

            bodySway.fromTo(
                [leftArm, rightArm],
                {
                    rotation: 1.6,
                },
                {
                    rotation: -1.6,
                },
                0
            );

            // ========================================
            // HEAD MOVEMENT
            // ========================================

            gsap.fromTo(
                head,
                {
                    rotation: -2,
                },
                {
                    rotation: 2,
                    duration: 2.8,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                }
            );


            // ========================================
            // TAIL MOVEMENT
            // ========================================

            gsap.fromTo(
                tail,
                {
                    rotation: -4,
                },
                {
                    rotation: 4,
                    duration: 2.1,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                }
            );

            // ========================================
            // RELAXED LEG MOVEMENT
            // ========================================

            gsap.fromTo(
                leftLeg,
                {
                    rotation: -2.5,
                },
                {
                    rotation: 2.5,
                    duration: 2.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                }
            );

            gsap.fromTo(
                rightLeg,
                {
                    rotation: 2.5,
                },
                {
                    rotation: -2.5,
                    duration: 2.4,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                }
            );

            // ========================================
            // SUBTLE BREATHING
            // ========================================

            gsap.to(torso, {
                scaleX: 1.018,
                scaleY: 1.008,
                duration: 1.7,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

        }, container);

        return () => ctx.revert();

    }, []);

    // ========================================
    // SVG CHARACTER
    // ========================================

    return (
        <div className="monkey-mascot" ref={mascotRef}>

            <svg
                viewBox="0 0 600 700"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Playful monkey hanging from a tree branch"
            >

                <defs>

                    {/* FUR GRADIENT */}

                    <radialGradient
                        id={`${uid}-fur`}
                        cx="35%"
                        cy="25%"
                        r="80%"
                    >
                        <stop offset="0%" stopColor="#C28C5E" />
                        <stop offset="45%" stopColor="#956039" />
                        <stop offset="100%" stopColor="#49291C" />
                    </radialGradient>

                    {/* LIMB GRADIENT */}

                    <linearGradient
                        id={`${uid}-limb`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="70%"
                    >
                        <stop offset="0%" stopColor="#BC8556" />
                        <stop offset="50%" stopColor="#86502F" />
                        <stop offset="100%" stopColor="#49291C" />
                    </linearGradient>

                    {/* SKIN GRADIENT */}

                    <radialGradient
                        id={`${uid}-skin`}
                        cx="35%"
                        cy="20%"
                        r="90%"
                    >
                        <stop offset="0%" stopColor="#FFE5C5" />
                        <stop offset="55%" stopColor="#EBC39A" />
                        <stop offset="100%" stopColor="#B98056" />
                    </radialGradient>

                    {/* EAR GRADIENT */}

                    <radialGradient id={`${uid}-ear`}>
                        <stop offset="0%" stopColor="#D79C81" />
                        <stop offset="100%" stopColor="#9C6040" />
                    </radialGradient>

                    {/* IRIS GRADIENT */}

                    <radialGradient id={`${uid}-iris`}>
                        <stop offset="0%" stopColor="#AD7443" />
                        <stop offset="65%" stopColor="#654026" />
                        <stop offset="100%" stopColor="#261A14" />
                    </radialGradient>

                    {/* EYE WHITE */}

                    <radialGradient id={`${uid}-eyeWhite`}>
                        <stop offset="70%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#DED1C3" />
                    </radialGradient>

                    {/* EYELID GRADIENT */}

                    <linearGradient
                        id={`${uid}-eyelid`}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#EBC39A" />
                        <stop offset="100%" stopColor="#D6AA80" />
                    </linearGradient>

                    {/* LEFT EYE CLIPPING PATH */}

                    <clipPath id={`${uid}-leftEyeClip`}>
                        <ellipse
                            cx="248"
                            cy="229"
                            rx="40"
                            ry="41"
                        />
                    </clipPath>

                    {/* RIGHT EYE CLIPPING PATH */}

                    <clipPath id={`${uid}-rightEyeClip`}>
                        <ellipse
                            cx="352"
                            cy="229"
                            rx="40"
                            ry="41"
                        />
                    </clipPath>

                    {/* BRANCH GRADIENT */}

                    <linearGradient
                        id={`${uid}-branch`}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#A27B50" />
                        <stop offset="45%" stopColor="#795335" />
                        <stop offset="100%" stopColor="#40291B" />
                    </linearGradient>

                    {/* LEAF GRADIENT */}

                    <linearGradient
                        id={`${uid}-leaf`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="#A4B16B" />
                        <stop offset="100%" stopColor="#52613A" />
                    </linearGradient>

                    {/* CHEEK GRADIENT */}

                    <radialGradient id={`${uid}-cheek`}>
                        <stop
                            offset="0%"
                            stopColor="#D98E78"
                            stopOpacity="0.5"
                        />

                        <stop
                            offset="100%"
                            stopColor="#D98E78"
                            stopOpacity="0"
                        />
                    </radialGradient>

                </defs>

                {/* ========================================
                    TREE BRANCH
                ======================================== */}

                <g className="monkey-branch">

                    <path
                        d="M-20 77
                           C110 105 195 56 305 75
                           S485 105 620 40"
                        fill="none"
                        stroke={paint('branch')}
                        strokeWidth="34"
                        strokeLinecap="round"
                    />

                    <path
                        d="M0 69
                           C125 94 195 48 305 67
                           S485 97 600 38"
                        fill="none"
                        stroke="#C49B70"
                        strokeWidth="5"
                        opacity="0.4"
                        strokeLinecap="round"
                    />

                    <path
                        d="M455 79 Q495 48 520 16"
                        fill="none"
                        stroke="#795335"
                        strokeWidth="10"
                        strokeLinecap="round"
                    />

                    <path
                        d="M505 34
                           Q506 2 553 4
                           Q543 38 505 34"
                        fill={paint('leaf')}
                    />

                    <path
                        d="M481 58
                           Q453 20 420 30
                           Q432 66 481 58"
                        fill={paint('leaf')}
                    />

                </g>

                {/* ========================================
                    MONKEY CHARACTER
                ======================================== */}

                <g className="monkey-character">

                    {/* TAIL */}

                    <g className="monkey-tail">

                        <path
                            d="M358 486
                               C438 535 520 493 506 421
                               C498 377 442 375 435 411
                               C429 438 460 450 473 429"
                            fill="none"
                            stroke="#49291C"
                            strokeWidth="30"
                            strokeLinecap="round"
                        />

                        <path
                            d="M358 482
                               C438 531 516 489 502 421
                               C494 381 446 379 439 411
                               C433 434 460 446 473 429"
                            fill="none"
                            stroke={paint('limb')}
                            strokeWidth="23"
                            strokeLinecap="round"
                        />

                    </g>

                    {/* LEFT ARM */}

                    <g className="monkey-left-arm">

                        <path
                            d="M237 350
                               C190 303 171 220 185 94"
                            fill="none"
                            stroke="#49291C"
                            strokeWidth="52"
                            strokeLinecap="round"
                        />

                        <path
                            d="M235 345
                               C190 300 171 220 185 94"
                            fill="none"
                            stroke={paint('limb')}
                            strokeWidth="45"
                            strokeLinecap="round"
                        />

                    </g>

                    {/* RIGHT ARM */}

                    <g className="monkey-right-arm">

                        <path
                            d="M363 350
                               C410 303 429 220 415 94"
                            fill="none"
                            stroke="#49291C"
                            strokeWidth="52"
                            strokeLinecap="round"
                        />

                        <path
                            d="M365 345
                               C410 300 429 220 415 94"
                            fill="none"
                            stroke={paint('limb')}
                            strokeWidth="45"
                            strokeLinecap="round"
                        />

                    </g>

                    {/* LEFT LEG */}

                    <g className="monkey-left-leg">

                        <path
                            d="M254 470
                               Q215 525 239 575"
                            fill="none"
                            stroke={paint('limb')}
                            strokeWidth="58"
                            strokeLinecap="round"
                        />

                        <ellipse
                            cx="236"
                            cy="581"
                            rx="37"
                            ry="23"
                            transform="rotate(-12 236 581)"
                            fill={paint('skin')}
                        />

                        <path
                            d="M220 570 L218 586
                               M233 568 L232 588
                               M246 570 L245 587"
                            stroke="#A87550"
                            strokeWidth="2"
                            opacity="0.6"
                            strokeLinecap="round"
                        />

                    </g>

                    {/* RIGHT LEG */}

                    <g className="monkey-right-leg">

                        <path
                            d="M346 470
                               Q385 525 361 575"
                            fill="none"
                            stroke={paint('limb')}
                            strokeWidth="58"
                            strokeLinecap="round"
                        />

                        <ellipse
                            cx="364"
                            cy="581"
                            rx="37"
                            ry="23"
                            transform="rotate(12 364 581)"
                            fill={paint('skin')}
                        />

                        <path
                            d="M350 570 L350 587
                               M364 568 L364 588
                               M377 570 L378 586"
                            stroke="#A87550"
                            strokeWidth="2"
                            opacity="0.6"
                            strokeLinecap="round"
                        />

                    </g>

                    {/* TORSO */}

                    <g className="monkey-torso">

                        <ellipse
                            cx="300"
                            cy="422"
                            rx="100"
                            ry="125"
                            fill={paint('fur')}
                        />

                        <ellipse
                            cx="300"
                            cy="437"
                            rx="66"
                            ry="88"
                            fill={paint('skin')}
                        />

                        <ellipse
                            cx="300"
                            cy="490"
                            rx="5"
                            ry="3"
                            fill="#A87550"
                            opacity="0.65"
                        />

                    </g>

                    {/* ========================================
                        MONKEY HEAD
                    ======================================== */}

                    <g className="monkey-head">

                        {/* LEFT EAR */}

                        <g className="monkey-left-ear">

                            <ellipse
                                cx="173"
                                cy="245"
                                rx="48"
                                ry="54"
                                fill={paint('fur')}
                            />

                            <ellipse
                                cx="169"
                                cy="246"
                                rx="31"
                                ry="37"
                                fill={paint('skin')}
                            />

                            <ellipse
                                cx="174"
                                cy="249"
                                rx="20"
                                ry="26"
                                fill={paint('ear')}
                            />

                        </g>

                        {/* RIGHT EAR */}

                        <g className="monkey-right-ear">

                            <ellipse
                                cx="427"
                                cy="245"
                                rx="48"
                                ry="54"
                                fill={paint('fur')}
                            />

                            <ellipse
                                cx="431"
                                cy="246"
                                rx="31"
                                ry="37"
                                fill={paint('skin')}
                            />

                            <ellipse
                                cx="426"
                                cy="249"
                                rx="20"
                                ry="26"
                                fill={paint('ear')}
                            />

                        </g>

                        {/* MAIN HEAD */}

                        <ellipse
                            cx="300"
                            cy="246"
                            rx="140"
                            ry="142"
                            fill={paint('fur')}
                        />

                        {/* HAIR TUFT */}

                        <path
                            d="M258 120
                               Q239 76 280 99
                               Q282 66 309 105
                               Q340 75 345 126
                               Z"
                            fill={paint('fur')}
                        />

                        {/* FACE */}

                        <path
                            d="M300 166
                               C252 115 185 166 189 238
                               C171 304 224 365 300 369
                               C376 365 429 304 411 238
                               C415 166 348 115 300 166
                               Z"
                            fill={paint('skin')}
                        />

                        {/* EYEBROWS */}

                        <g className="monkey-eyebrows">

                            <path
                                d="M229 177
                                   Q246 163 263 174"
                                fill="none"
                                stroke="#704326"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />

                            <path
                                d="M337 174
                                   Q354 163 371 177"
                                fill="none"
                                stroke="#704326"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />

                        </g>

                        {/* ========================================
                            LEFT EYE
                        ======================================== */}

                        <g className="monkey-left-eye">

                            <ellipse
                                cx="248"
                                cy="230"
                                rx="43"
                                ry="44"
                                fill="#B78965"
                            />

                            <ellipse
                                cx="248"
                                cy="229"
                                rx="40"
                                ry="41"
                                fill={paint('eyeWhite')}
                            />

                            <g clipPath={paint('leftEyeClip')}>

                                <g className="monkey-left-pupil">

                                    <circle
                                        cx="252"
                                        cy="240"
                                        r="27"
                                        fill={paint('iris')}
                                    />

                                    <circle
                                        cx="252"
                                        cy="242"
                                        r="20"
                                        fill="#1D1410"
                                    />

                                    <circle
                                        cx="243"
                                        cy="229"
                                        r="9"
                                        fill="#FFFFFF"
                                    />

                                    <circle
                                        cx="262"
                                        cy="251"
                                        r="3.5"
                                        fill="#FFFFFF"
                                        opacity="0.8"
                                    />

                                </g>

                                {/* LEFT EYELID */}

                                <rect
                                    className="monkey-eyelid"
                                    x="205"
                                    y="186"
                                    width="86"
                                    height="88"
                                    fill={paint('eyelid')}
                                />

                            </g>

                        </g>

                        {/* ========================================
                            RIGHT EYE
                        ======================================== */}

                        <g className="monkey-right-eye">

                            <ellipse
                                cx="352"
                                cy="230"
                                rx="43"
                                ry="44"
                                fill="#B78965"
                            />

                            <ellipse
                                cx="352"
                                cy="229"
                                rx="40"
                                ry="41"
                                fill={paint('eyeWhite')}
                            />

                            <g clipPath={paint('rightEyeClip')}>

                                <g className="monkey-right-pupil">

                                    <circle
                                        cx="348"
                                        cy="240"
                                        r="27"
                                        fill={paint('iris')}
                                    />

                                    <circle
                                        cx="348"
                                        cy="242"
                                        r="20"
                                        fill="#1D1410"
                                    />

                                    <circle
                                        cx="339"
                                        cy="229"
                                        r="9"
                                        fill="#FFFFFF"
                                    />

                                    <circle
                                        cx="358"
                                        cy="251"
                                        r="3.5"
                                        fill="#FFFFFF"
                                        opacity="0.8"
                                    />

                                </g>

                                {/* RIGHT EYELID */}

                                <rect
                                    className="monkey-eyelid"
                                    x="309"
                                    y="186"
                                    width="86"
                                    height="88"
                                    fill={paint('eyelid')}
                                />

                            </g>

                        </g>

                        {/* CHEEKS */}

                        <ellipse
                            cx="213"
                            cy="293"
                            rx="29"
                            ry="20"
                            fill={paint('cheek')}
                        />

                        <ellipse
                            cx="387"
                            cy="293"
                            rx="29"
                            ry="20"
                            fill={paint('cheek')}
                        />

                        {/* NOSE */}

                        <g className="monkey-nose">

                            <path
                                d="M284 283
                                   Q289 274 295 281"
                                fill="none"
                                stroke="#A87550"
                                strokeWidth="5"
                                strokeLinecap="round"
                            />

                            <path
                                d="M305 281
                                   Q311 274 316 283"
                                fill="none"
                                stroke="#A87550"
                                strokeWidth="5"
                                strokeLinecap="round"
                            />

                        </g>

                        {/* ========================================
                            TOOTHLESS SMILE
                        ======================================== */}

                        <g className="monkey-mouth">

                            <path
                                d="M239 303
                                   Q244 294 253 298"
                                fill="none"
                                stroke="#B98056"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />

                            <path
                                d="M347 298
                                   Q356 294 361 303"
                                fill="none"
                                stroke="#B98056"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />

                            <path
                                d="M242 300
                                   C266 323 334 323 358 300
                                   C350 340 330 356 300 357
                                   C270 356 250 340 242 300
                                   Z"
                                fill="#482019"
                            />

                            <path
                                d="M259 328
                                   Q300 347 341 328
                                   Q330 353 300 354
                                   Q270 353 259 328
                                   Z"
                                fill="#77372C"
                            />

                            <path
                                d="M272 347
                                   C279 332 291 334 300 340
                                   C309 334 321 332 328 347
                                   Q300 361 272 347
                                   Z"
                                fill="#D9867B"
                            />

                            <path
                                d="M281 345
                                   Q300 338 319 345"
                                fill="none"
                                stroke="#EBA69A"
                                strokeWidth="3"
                                strokeLinecap="round"
                                opacity="0.6"
                            />

                        </g>

                    </g>

                </g>

                {/* ========================================
                    LEFT HAND
                ======================================== */}

                <g className="monkey-left-hand">

                    <ellipse
                        cx="185"
                        cy="94"
                        rx="31"
                        ry="25"
                        fill={paint('skin')}
                    />

                    {[165, 179, 193, 207].map((x) => (
                        <rect
                            key={x}
                            x={x - 7}
                            y="65"
                            width="14"
                            height="35"
                            rx="7"
                            fill={paint('skin')}
                            stroke="#B98056"
                            strokeWidth="1"
                        />
                    ))}

                    <ellipse
                        cx="211"
                        cy="99"
                        rx="12"
                        ry="18"
                        transform="rotate(30 211 99)"
                        fill={paint('skin')}
                    />

                </g>

                {/* ========================================
                    RIGHT HAND
                ======================================== */}

                <g className="monkey-right-hand">

                    <ellipse
                        cx="415"
                        cy="94"
                        rx="31"
                        ry="25"
                        fill={paint('skin')}
                    />

                    {[395, 409, 423, 437].map((x) => (
                        <rect
                            key={x}
                            x={x - 7}
                            y="65"
                            width="14"
                            height="35"
                            rx="7"
                            fill={paint('skin')}
                            stroke="#B98056"
                            strokeWidth="1"
                        />
                    ))}

                    <ellipse
                        cx="389"
                        cy="99"
                        rx="12"
                        ry="18"
                        transform="rotate(-30 389 99)"
                        fill={paint('skin')}
                    />

                </g>

            </svg>

        </div>
    );
}

export default MonkeyMascot;
