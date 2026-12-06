import { useRef, useId, useLayoutEffect } from 'react';
import gsap from 'gsap';
import '../styles/ImprovementIllustration.css';

function ImprovementIllustration() {

    const svgRef = useRef(null);

    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

    const paint = (name) => `url(#${uid}-${name})`;

    useLayoutEffect(() => {

        const svg = svgRef.current;

        if (!svg) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {

            const select = gsap.utils.selector(svg);

            const head = select('.improvement-head');
            const leftArm = select('.improvement-left-arm');
            const rightArm = select('.improvement-right-arm');

            gsap.set(head, {
                svgOrigin: '480 235',
            });

            gsap.set(leftArm, {
                svgOrigin: '315 390',
            });

            gsap.set(rightArm, {
                svgOrigin: '650 390',
            });

            // INSPECTING THE BAGEL HALVES

            const inspection = gsap.timeline({
                repeat: -1,
                repeatDelay: 1,
                defaults: {
                    ease: 'sine.inOut',
                },
            });

            inspection

                .to(leftArm, {
                    rotation: -3,
                    duration: 1.5,
                }, 0)

                .to(head, {
                    rotation: -3,
                    duration: 1.5,
                }, 0)

                .to(leftArm, {
                    rotation: 0,
                    duration: 1.5,
                }, 2)

                .to(rightArm, {
                    rotation: 3,
                    duration: 1.5,
                }, 2)

                .to(head, {
                    rotation: 2,
                    duration: 1.5,
                }, 2)

                .to(rightArm, {
                    rotation: 0,
                    duration: 1.2,
                }, 4)

                .to(head, {
                    rotation: 0,
                    duration: 1.2,
                }, 4);

            // GENTLE PLANT MOVEMENT

            gsap.to(select('.improvement-plant'), {
                rotation: 3,
                svgOrigin: '65 0',
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // SOFT SUNLIGHT

            gsap.to(select('.improvement-sunlight'), {
                opacity: 0.12,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // PHONE NOTIFICATION

            gsap.to(select('.improvement-notification'), {
                opacity: 0.35,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

        });

        return () => mm.revert();

    }, []);

    // REUSABLE BAKED BAGEL

    const Bagel = ({ x, y, scale = 1, rotation = 0 }) => (

        <g
            transform={`
                translate(${x} ${y})
                rotate(${rotation})
                scale(${scale})
            `}
        >

            <ellipse
                cy="9"
                rx="43"
                ry="20"
                fill="#79502F"
                opacity="0.2"
            />

            <path
                d="
                    M-43 0
                    a43 23 0 1 0 86 0
                    a43 23 0 1 0 -86 0

                    M-13 0
                    a13 8 0 1 1 26 0
                    a13 8 0 1 1 -26 0
                "
                fillRule="evenodd"
                fill={paint('bagel')}
                stroke="#985B2E"
                strokeWidth="2"
            />

            <path
                d="M-32 -9 Q-20 -21 0 -19"
                fill="none"
                stroke="#F5CB86"
                strokeWidth="3"
                strokeLinecap="round"
            />

            {Array.from({ length: 15 }, (_, index) => {

                const angle = index * Math.PI * 2 / 15;

                return (

                    <ellipse
                        key={index}
                        cx={Math.cos(angle) * 29}
                        cy={Math.sin(angle) * 15}
                        rx="2"
                        ry="1"
                        fill="#F9DDA7"
                        transform={`rotate(
                            ${index * 24}
                            ${Math.cos(angle) * 29}
                            ${Math.sin(angle) * 15}
                        )`}
                    />

                );

            })}

        </g>

    );

    // REUSABLE SLICED BAGEL HALF

    const BagelHalf = ({ x, y, rotation = 0 }) => (

        <g transform={`translate(${x} ${y}) rotate(${rotation})`}>

            <ellipse
                cy="9"
                rx="45"
                ry="27"
                fill={paint('bagel')}
                stroke="#985B2E"
                strokeWidth="2.5"
            />

            <path
                d="
                    M-45 0
                    a45 27 0 1 0 90 0
                    a45 27 0 1 0 -90 0

                    M-12 0
                    a12 8 0 1 1 24 0
                    a12 8 0 1 1 -24 0
                "
                fillRule="evenodd"
                fill="#F5D9A5"
                stroke="#B8793C"
                strokeWidth="3"
            />

            {/* CRUMB TEXTURE */}

            {Array.from({ length: 24 }, (_, index) => {

                const angle = index * 2.39996;

                const radius = 19 + (index % 4) * 5;

                return (

                    <ellipse
                        key={index}
                        cx={Math.cos(angle) * radius}
                        cy={Math.sin(angle) * radius * 0.53}
                        rx={1.5 + index % 3}
                        ry={1 + index % 2}
                        fill="#C79B63"
                        opacity="0.55"
                    />

                );

            })}

        </g>

    );

    return (

        <svg
            ref={svgRef}
            className="improvement-illustration"
            viewBox="0 0 960 540"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="The founder inspecting sliced bagels and refining her recipe in a sunlit kitchen"
        >

            <defs>

                <linearGradient id={`${uid}-wall`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#F1D6AC" />
                    <stop offset="100%" stopColor="#C99B6D" />

                </linearGradient>

                <linearGradient id={`${uid}-garden`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#D5E3A4" />
                    <stop offset="100%" stopColor="#71865C" />

                </linearGradient>

                <linearGradient id={`${uid}-skin`} x2="0.8" y2="1">

                    <stop offset="0%" stopColor="#E6B17E" />
                    <stop offset="100%" stopColor="#C48758" />

                </linearGradient>

                <linearGradient id={`${uid}-shirt`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#FFF4DF" />
                    <stop offset="100%" stopColor="#DFC49E" />

                </linearGradient>

                <linearGradient id={`${uid}-apron`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#526478" />
                    <stop offset="100%" stopColor="#263747" />

                </linearGradient>

                <radialGradient id={`${uid}-hair`}>

                    <stop offset="0%" stopColor="#654331" />
                    <stop offset="100%" stopColor="#35231E" />

                </radialGradient>

                <radialGradient id={`${uid}-bagel`} cx="35%" cy="25%" r="85%">

                    <stop offset="0%" stopColor="#F0BC70" />
                    <stop offset="60%" stopColor="#C58442" />
                    <stop offset="100%" stopColor="#8F5027" />

                </radialGradient>

                <linearGradient id={`${uid}-counter`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#D4A36C" />
                    <stop offset="100%" stopColor="#A96E42" />

                </linearGradient>

                <linearGradient id={`${uid}-sunbeam`} x2="0" y2="1">

                    <stop offset="0%" stopColor="#FFF4B8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FFF4B8" stopOpacity="0" />

                </linearGradient>

                <clipPath id={`${uid}-window-clip`}>

                    <rect x="204" y="0" width="552" height="342" />

                </clipPath>

                <clipPath id={`${uid}-apron-clip`}>

                    <path d="M390 327 Q480 350 570 327 L606 448 H354 Z" />

                </clipPath>

            </defs>

            {/* ROOM BACKGROUND */}

            <rect
                width="960"
                height="540"
                fill={paint('wall')}
            />

            {/* WINDOW */}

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
                width="552"
                height="342"
                fill={paint('garden')}
            />

            {/* TREES OUTSIDE */}

            <g clipPath={paint('window-clip')}>

                <path
                    d="M290 342 Q330 170 280 0 M650 342 Q610 160 690 0"
                    fill="none"
                    stroke="#7B7650"
                    strokeWidth="22"
                />

                {Array.from({ length: 35 }, (_, index) => (

                    <circle
                        key={index}
                        cx={204 + (index * 97) % 552}
                        cy={(index * 63) % 330}
                        r={25 + (index % 5) * 7}
                        fill={[
                            '#71865C',
                            '#92A46A',
                            '#B5C583',
                            '#CBD49A',
                            '#83965D',
                        ][index % 5]}
                        opacity="0.85"
                    />

                ))}

                <g
                    className="improvement-sunlight"
                    opacity="0.35"
                >

                    <path
                        d="M690 0 L725 0 L390 342 L275 342 Z"
                        fill={paint('sunbeam')}
                    />

                    <path
                        d="M750 0 L780 0 L610 342 L525 342 Z"
                        fill={paint('sunbeam')}
                    />

                </g>

            </g>

            {/* WINDOW FRAME */}

            <path
                d="
                    M385 0 V350
                    M575 0 V350
                    M200 119 H760
                    M200 236 H760
                "
                stroke="#56392B"
                strokeWidth="10"
                fill="none"
            />

            <rect
                x="177"
                y="345"
                width="606"
                height="18"
                rx="4"
                fill="#805536"
            />

            {/* KITCHEN SHELVES */}

            {[0, 791].map((x) => (

                <g key={x} transform={`translate(${x} 0)`}>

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

                    {[
                        [20, 65, 43, 65, '#EAD6B3'],
                        [78, 75, 32, 55, '#C3A279'],
                        [119, 71, 31, 59, '#E8CF9E'],
                        [18, 178, 48, 73, '#E1C9A0'],
                        [82, 191, 55, 60, '#C89D64'],
                        [22, 302, 55, 74, '#EAD6B3'],
                    ].map(([jx, jy, w, h, colour], index) => (

                        <g
                            key={index}
                            stroke="#674630"
                            strokeWidth="2.5"
                        >

                            <rect
                                x={jx}
                                y={jy}
                                width={w}
                                height={h}
                                rx="7"
                                fill={colour}
                            />

                            <rect
                                x={jx - 1}
                                y={jy - 8}
                                width={w + 2}
                                height="11"
                                rx="3"
                                fill="#AD8451"
                            />

                            <path
                                d={`M${jx + 7} ${jy + 12} v${h - 25}`}
                                stroke="#FFF5DF"
                                opacity="0.45"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />

                        </g>

                    ))}

                </g>

            ))}

            {/* HANGING PLANT */}

            <g className="improvement-plant">

                <path
                    d="M35 0 Q100 60 65 155"
                    fill="none"
                    stroke="#53673E"
                    strokeWidth="4"
                />

                {[
                    [53, 27, -35],
                    [79, 52, 35],
                    [62, 78, -35],
                    [83, 103, 35],
                    [61, 135, -15],
                ].map(([x, y, angle], index) => (

                    <ellipse
                        key={index}
                        cx={x}
                        cy={y}
                        rx="15"
                        ry="24"
                        transform={`rotate(${angle} ${x} ${y})`}
                        fill={index % 2 ? '#91A85E' : '#748B56'}
                    />

                ))}

            </g>

            {/* BACK COUNTER */}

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

            {/* CHARACTER BODY */}

            <g
                stroke="#654330"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* SWEATER */}

                <path
                    d="
                        M410 239
                        Q338 240 328 306
                        L300 419
                        Q305 449 365 448
                        H650
                        Q694 443 676 389
                        L637 291
                        Q621 240 550 239 Z
                    "
                    fill={paint('shirt')}
                />

                {/* NECK */}

                <path
                    d="
                        M442 209
                        L438 251
                        Q480 290 524 249
                        L520 207 Z
                    "
                    fill={paint('skin')}
                />

                {/* COLLAR */}

                <path
                    d="M430 250 Q480 303 535 250"
                    fill="none"
                    stroke="#C5A581"
                    strokeWidth="12"
                />

                {/* APRON STRAPS */}

                <path
                    d="M420 245 L390 331 M540 245 L570 331"
                    stroke="#334658"
                    strokeWidth="17"
                    fill="none"
                />

                {/* APRON BODY */}

                <path
                    d="M390 327 Q480 350 570 327 L606 448 H354 Z"
                    fill={paint('apron')}
                    stroke="#263747"
                />

                <g
                    clipPath={paint('apron-clip')}
                    stroke="#E6D9C4"
                    strokeWidth="3"
                    fill="none"
                >

                    <path
                        d="
                            M408 337 L389 448
                            M440 343 L430 448
                            M480 345 V448
                            M520 343 L530 448
                            M552 337 L571 448
                        "
                    />

                </g>

                {/* CHARACTER HEAD */}

                <g className="improvement-head">

                    {/* BACK HAIR */}

                    <path
                        d="
                            M389 208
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
                            L410 250 Z
                        "
                        fill={paint('hair')}
                        stroke="#35231E"
                    />

                    <path
                        d="
                            M561 180
                            Q610 184 603 226
                            Q620 256 585 275
                            Q551 279 543 243 Z
                        "
                        fill={paint('hair')}
                    />

                    {/* EAR */}

                    <ellipse
                        cx="565"
                        cy="166"
                        rx="15"
                        ry="22"
                        fill={paint('skin')}
                    />

                    {/* FACE */}

                    <path
                        d="
                            M393 117
                            Q395 72 475 65
                            Q557 67 566 128
                            L558 184
                            Q545 237 481 247
                            Q421 244 400 194 Z
                        "
                        fill={paint('skin')}
                    />

                    {/* FRONT HAIR */}

                    <path
                        d="
                            M390 128
                            Q375 72 421 52
                            Q456 35 483 59
                            Q526 35 554 66
                            Q586 91 565 137
                            Q550 114 533 102
                            Q499 91 483 67
                            Q458 96 425 101
                            Q406 110 390 128 Z
                        "
                        fill={paint('hair')}
                        stroke="#35231E"
                    />

                    {/* CURL DETAILS */}

                    <path
                        d="
                            M399 90 Q419 59 456 64
                            M514 62 Q547 69 557 99
                            M381 145 Q365 169 390 186
                            M582 202 Q601 222 579 237
                        "
                        stroke="#926C4D"
                        strokeWidth="3"
                        fill="none"
                    />

                    {/* EYEBROWS */}

                    <path
                        d="
                            M418 135 Q434 126 450 135
                            M495 135 Q511 126 527 135
                        "
                        stroke="#493024"
                        strokeWidth="4"
                        fill="none"
                    />

                    {/* SMALLER, NATURALLY POSITIONED EYES */}

                    {[434, 511].map((x, index) => (

                        <g key={index}>

                            <defs>

                                <clipPath id={`${uid}-eye-${index}`}>

                                    <path
                                        d={`
                                            M${x - 15} 153
                                            Q${x} 139 ${x + 15} 153
                                            Q${x} 165 ${x - 15} 153 Z
                                        `}
                                    />

                                </clipPath>

                            </defs>

                            {/* EYE WHITE */}

                            <path
                                d={`
                                    M${x - 15} 153
                                    Q${x} 139 ${x + 15} 153
                                    Q${x} 165 ${x - 15} 153 Z
                                `}
                                fill="#FFF5E5"
                                stroke="none"
                            />

                            {/* CLIPPED PUPIL */}

                            <g clipPath={paint(`eye-${index}`)}>

                                <circle
                                    cx={x - 3}
                                    cy="156"
                                    r="8"
                                    fill="#35231E"
                                    stroke="none"
                                />

                                <circle
                                    cx={x - 5}
                                    cy="152"
                                    r="2"
                                    fill="#FFFFFF"
                                    stroke="none"
                                />

                            </g>

                            {/* UPPER EYELID */}

                            <path
                                d={`
                                    M${x - 15} 153
                                    Q${x} 139 ${x + 15} 153
                                `}
                                fill="none"
                                stroke="#493024"
                                strokeWidth="2.8"
                            />

                        </g>

                    ))}

                    {/* NOSE */}

                    <path
                        d="M473 153 Q465 174 472 178 L481 177"
                        fill="none"
                        stroke="#A76C48"
                        strokeWidth="3"
                    />

                    {/* CHEEKS */}

                    <ellipse
                        cx="420"
                        cy="185"
                        rx="15"
                        ry="7"
                        fill="#D68E77"
                        opacity="0.45"
                        stroke="none"
                    />

                    <ellipse
                        cx="535"
                        cy="185"
                        rx="15"
                        ry="7"
                        fill="#D68E77"
                        opacity="0.45"
                        stroke="none"
                    />

                    {/* GENTLE CLOSED-MOUTH SMILE */}

                    <path
                        d="M453 200 Q478 216 503 198"
                        fill="none"
                        stroke="#854D3B"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                    />

                    <path
                        d="M470 217 Q480 220 489 216"
                        stroke="#B87958"
                        strokeWidth="2"
                        fill="none"
                    />

                    {/* FLOUR ON CHEEK */}

                    <g fill="#FFF2D6" stroke="none" opacity="0.8">

                        <circle cx="541" cy="186" r="5" />
                        <circle cx="548" cy="181" r="3" />
                        <circle cx="546" cy="191" r="3" />

                    </g>

                </g>

            </g>

            {/* WORK COUNTER */}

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

            {/* LEFT ARM — RAISED BAGEL HALF */}

            <g
                className="improvement-left-arm"
                stroke="#654330"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* SLEEVE */}

                <path
                    d="
                        M329 301
                        Q288 329 283 371
                        Q279 406 314 418
                        Q345 422 365 389
                        L383 332
                        Q357 302 329 301 Z
                    "
                    fill={paint('shirt')}
                />

                {/* FOREARM */}

                <path
                    d="
                        M296 370
                        Q287 345 298 320
                        L321 248
                        Q327 232 345 238
                        Q357 246 350 263
                        L337 337
                        Q332 372 316 381 Z
                    "
                    fill={paint('skin')}
                />

                {/* BAGEL HALF */}

                <BagelHalf
                    x={357}
                    y={234}
                    rotation={35}
                />

                {/* FINGERS */}

                <path
                    d="
                        M320 253
                        Q311 236 324 225
                        L337 217
                        Q346 215 347 222
                        L333 235
                        L349 230
                        Q357 229 358 236
                        L339 249
                        Q333 260 320 253 Z
                    "
                    fill={paint('skin')}
                    strokeWidth="2.5"
                />

                <path
                    d="M327 239 L339 231"
                    stroke="#B17B51"
                    strokeWidth="2"
                />

            </g>

            {/* RIGHT ARM — SECOND BAGEL HALF */}

            <g
                className="improvement-right-arm"
                stroke="#654330"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* SLEEVE */}

                <path
                    d="
                        M632 302
                        Q677 334 682 379
                        Q685 414 647 423
                        Q616 422 599 391
                        L577 332
                        Q602 302 632 302 Z
                    "
                    fill={paint('shirt')}
                />

                {/* FOREARM */}

                <path
                    d="
                        M652 379
                        Q640 396 620 382
                        L553 310
                        Q542 299 553 285
                        Q565 275 577 289
                        L641 345
                        Q662 360 652 379 Z
                    "
                    fill={paint('skin')}
                />

                {/* BAGEL HALF */}

                <BagelHalf
                    x={534}
                    y={281}
                    rotation={-5}
                />

                {/* HAND */}

                <path
                    d="
                        M559 309
                        Q539 304 529 293
                        Q523 285 531 282
                        L548 290
                        L540 280
                        Q538 273 545 272
                        L563 284
                        Q577 293 570 304 Z
                    "
                    fill={paint('skin')}
                    strokeWidth="2.5"
                />

            </g>

            {/* FLOUR JAR */}

            <g stroke="#88613D" strokeWidth="2.5">

                <rect
                    x="12"
                    y="336"
                    width="65"
                    height="135"
                    rx="12"
                    fill="#F0E2C8"
                />

                <rect
                    x="10"
                    y="329"
                    width="69"
                    height="14"
                    rx="4"
                    fill="#B88B50"
                />

                <path
                    d="M22 351 V446"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    opacity="0.5"
                />

            </g>

            {/* DIGITAL WEIGHING SCALE */}

            <g>

                <path
                    d="M103 420 H210 L231 474 H85 Z"
                    fill="#B9A99A"
                    stroke="#77675B"
                    strokeWidth="3"
                />

                <rect
                    x="132"
                    y="445"
                    width="62"
                    height="19"
                    rx="3"
                    fill="#66786C"
                />

                <text
                    x="163"
                    y="459"
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="monospace"
                    fill="#E5EDCF"
                >
                    250 g
                </text>

                <path
                    d="M91 388 Q105 431 158 431 Q211 431 225 388 Z"
                    fill="#BFC3BA"
                    stroke="#777C73"
                    strokeWidth="3"
                />

                <ellipse
                    cx="158"
                    cy="388"
                    rx="67"
                    ry="15"
                    fill="#E6E6D9"
                    stroke="#777C73"
                    strokeWidth="3"
                />

            </g>

            {/* OPEN RECIPE NOTEBOOK */}

            <g strokeLinejoin="round">

                <path
                    d="
                        M325 433
                        L470 425
                        L615 433
                        L644 505
                        L478 498
                        L307 505 Z
                    "
                    fill="#88613D"
                />

                <path
                    d="
                        M331 428
                        Q405 416 478 435
                        L478 494
                        Q395 478 313 494 Z
                    "
                    fill="#FFF1D2"
                    stroke="#C7AA7D"
                    strokeWidth="2"
                />

                <path
                    d="
                        M478 435
                        Q550 416 610 428
                        L637 494
                        Q550 478 478 494 Z
                    "
                    fill="#FFF1D2"
                    stroke="#C7AA7D"
                    strokeWidth="2"
                />

                {Array.from({ length: 6 }, (_, index) => (

                    <g key={index}>

                        <path
                            d={`
                                M${345 - index * 2} ${441 + index * 7}
                                Q400 ${435 + index * 7}
                                461 ${446 + index * 7}
                            `}
                            fill="none"
                            stroke="#C7AA7D"
                            strokeWidth="1.5"
                        />

                        <path
                            d={`
                                M493 ${446 + index * 7}
                                Q550 ${435 + index * 7}
                                ${599 + index * 3} ${441 + index * 7}
                            `}
                            fill="none"
                            stroke="#C7AA7D"
                            strokeWidth="1.5"
                        />

                        <ellipse
                            cx="478"
                            cy={438 + index * 9}
                            rx="7"
                            ry="4"
                            fill="none"
                            stroke="#805536"
                            strokeWidth="2"
                        />

                    </g>

                ))}

                {/* PEN */}

                <path
                    d="M362 473 L425 443"
                    stroke="#302219"
                    strokeWidth="6"
                    strokeLinecap="round"
                />

                <path
                    d="M356 476 L362 473"
                    stroke="#C7AA7D"
                    strokeWidth="3"
                />

            </g>

            {/* SMARTPHONE WITH CUSTOMER FEEDBACK */}

            <g transform="translate(657 441) rotate(12)">

                <rect
                    width="73"
                    height="91"
                    rx="9"
                    fill="#302C2A"
                    stroke="#171717"
                    strokeWidth="3"
                />

                <rect
                    x="5"
                    y="7"
                    width="63"
                    height="76"
                    rx="5"
                    fill="#E9EFE7"
                />

                <rect
                    x="24"
                    y="3"
                    width="25"
                    height="3"
                    rx="1.5"
                    fill="#79716A"
                />

                {[17, 36, 55].map((y, index) => (

                    <g key={index}>

                        <rect
                            x={index === 1 ? 18 : 10}
                            y={y}
                            width="43"
                            height="14"
                            rx="6"
                            fill={index === 1 ? '#B6D5BD' : '#D0D9D1'}
                        />

                        <path
                            d={`M${index === 1 ? 24 : 16} ${y + 5} h28`}
                            stroke="#82988A"
                            strokeWidth="1.5"
                        />

                        <path
                            d={`M${index === 1 ? 24 : 16} ${y + 9} h20`}
                            stroke="#82988A"
                            strokeWidth="1.5"
                        />

                    </g>

                ))}

                <circle
                    className="improvement-notification"
                    cx="65"
                    cy="8"
                    r="6"
                    fill="#F9D548"
                />

            </g>

            {/* BAKING TRAY */}

            <g>

                <path
                    d="M754 422 L934 412 L960 493 L779 512 Z"
                    fill="#6D594B"
                    stroke="#56473D"
                    strokeWidth="3"
                />

                <path
                    d="M765 429 L926 423 L946 485 L786 500 Z"
                    fill="#E9D5B2"
                />

                <Bagel x={810} y={445} scale={0.85} />
                <Bagel x={901} y={439} scale={0.85} />
                <Bagel x={860} y={478} scale={0.9} />

            </g>

            {/* COOLING RACK */}

            <g>

                <path
                    d="M115 486 L289 478 L322 540 H86 Z"
                    fill="none"
                    stroke="#726D62"
                    strokeWidth="3"
                />

                {Array.from({ length: 12 }, (_, index) => (

                    <path
                        key={index}
                        d={`
                            M${115 + index * 15} 486
                            L${86 + index * 21} 540
                        `}
                        stroke="#726D62"
                        strokeWidth="1.5"
                    />

                ))}

                {[493, 505, 517, 529].map((y) => (

                    <path
                        key={y}
                        d={`M100 ${y} H310`}
                        stroke="#726D62"
                        strokeWidth="1.5"
                    />

                ))}

                <Bagel x={150} y={510} scale={0.95} />
                <Bagel x={245} y={505} scale={1.05} />

            </g>

            {/* SMALL INGREDIENT BOWLS */}

            {[
                [38, 483, '#E8CA91'],
                [55, 520, '#EAD9B4'],
                [278, 463, '#6B5140'],
            ].map(([x, y, colour], index) => (

                <g key={index}>

                    <path
                        d={`
                            M${x - 28} ${y}
                            Q${x - 22} ${y + 26}
                            ${x} ${y + 27}
                            Q${x + 22} ${y + 26}
                            ${x + 28} ${y} Z
                        `}
                        fill="#D6AE78"
                        stroke="#88613D"
                        strokeWidth="2"
                    />

                    <ellipse
                        cx={x}
                        cy={y}
                        rx="28"
                        ry="9"
                        fill={colour}
                        stroke="#88613D"
                        strokeWidth="2"
                    />

                </g>

            ))}

            {/* RECIPE NOTES */}

            <g transform="rotate(-8 536 520)">

                <rect
                    x="500"
                    y="506"
                    width="75"
                    height="34"
                    fill="#F4D775"
                />

                <path
                    d="M510 517 H562 M510 524 H551"
                    stroke="#B89B48"
                    strokeWidth="1.5"
                />

            </g>

        </svg>

    );

}

export default ImprovementIllustration;