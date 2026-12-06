function FailedBatchCounter({ paint }) {

    return (

        <g>

            {/* FLOUR ON COUNTER */}

            {Array.from({ length: 65 }, (_, index) => (

                <circle
                    key={index}
                    cx={30 + ((index * 47) % 900)}
                    cy={440 + ((index * 17) % 90)}
                    r={1 + (index % 3) * 0.8}
                    fill="#FFF0D1"
                    opacity="0.65"
                />

            ))}

            {/* ========================================
                MIXING BOWL
            ======================================== */}

            <g
                stroke="#88613D"
                strokeWidth="3"
            >

                <path
                    d="M20 405
                       Q35 496 116 499
                       Q197 496 212 405 Z"
                    fill="#D6AE78"
                />

                <ellipse
                    cx="116"
                    cy="405"
                    rx="96"
                    ry="23"
                    fill="#F7DFB5"
                />

                {/* LEFTOVER DOUGH */}

                <path
                    d="M49 410
                       Q58 390 80 403
                       Q99 386 115 405
                       Q140 394 161 413 Z"
                    fill="#EBD09D"
                    stroke="#C59C65"
                    strokeWidth="2"
                />

                {/* BOWL PATTERN */}

                <path
                    d="M34 441 Q116 473 198 441"
                    stroke="#87905F"
                    strokeWidth="4"
                    strokeDasharray="8 7"
                    fill="none"
                />

            </g>

            {/* ========================================
                RECIPE NOTEBOOK
            ======================================== */}

            <g
                strokeLinejoin="round"
                strokeLinecap="round"
            >

                {/* NOTEBOOK COVER */}

                <path
                    d="M184 482
                       L342 450
                       L414 515
                       L243 540 Z"
                    fill="#A67B50"
                    stroke="#795335"
                    strokeWidth="3"
                />

                {/* PAPER */}

                <path
                    d="M190 477
                       L342 448
                       L407 509
                       L242 534 Z"
                    fill="#FFF0D1"
                    stroke="#B79A72"
                    strokeWidth="2"
                />

                {/* HANDWRITTEN RECIPE LINES */}

                {Array.from({ length: 6 }, (_, index) => (

                    <path
                        key={index}
                        d={`M${211 + index * 7}
                            ${477 + index * 7}

                            L${333 + index * 7}
                            ${455 + index * 7}`}
                        stroke="#B7A18B"
                        strokeWidth="2"
                        strokeDasharray="12 4 18 5"
                        fill="none"
                    />

                ))}

                {/* SPIRAL BINDING */}

                {Array.from({ length: 7 }, (_, index) => (

                    <ellipse
                        key={index}
                        cx={194 + index * 7.4}
                        cy={479 + index * 8}
                        rx="8"
                        ry="4"
                        transform={`rotate(
                            40
                            ${194 + index * 7.4}
                            ${479 + index * 8}
                        )`}
                        fill="none"
                        stroke="#493024"
                        strokeWidth="2.5"
                    />

                ))}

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
                    d="M440 440
                       L803 418
                       L918 502
                       L502 532 Z"
                    fill="#6D594B"
                />

                <path
                    d="M457 446
                       L798 430
                       L895 493
                       L510 518 Z"
                    fill="#E9D5B2"
                />

                {/* BAKED BAGELS */}

                {[
                    [535, 458],
                    [655, 450],
                    [779, 444],
                    [608, 493],
                    [752, 486],
                ].map(([x, y], index) => (

                    <g
                        key={index}
                        transform={`translate(${x} ${y})`}
                    >

                        {/* SHADOW */}

                        <ellipse
                            cx="0"
                            cy="9"
                            rx="43"
                            ry="22"
                            fill="#79401F"
                            opacity="0.2"
                            stroke="none"
                        />

                        {/* BAGEL BODY */}

                        <path
                            d="M-43 0
                               a43 22 0 1 0 86 0
                               a43 22 0 1 0 -86 0

                               M-14 0
                               a14 7 0 1 1 28 0
                               a14 7 0 1 1 -28 0"
                            fillRule="evenodd"
                            fill={paint('baked-bagel')}
                            stroke="#79401F"
                            strokeWidth="2"
                        />

                        {/* GOLDEN HIGHLIGHT */}

                        <path
                            d="M-33 -8 Q-22 -20 0 -18"
                            fill="none"
                            stroke="#E7AD61"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />

                        {/* HARD CRUST CRACKS */}

                        <path
                            d="M-29 -12
                               L-22 -4
                               L-28 5

                               M20 -15
                               L17 -8
                               L27 -4

                               M25 13
                               L17 8"
                            stroke="#79401F"
                            strokeWidth="2"
                            fill="none"
                        />

                    </g>

                ))}

            </g>

            {/* ========================================
                ROLLING PIN
            ======================================== */}

            <g transform="rotate(-20 865 520)">

                <rect
                    x="782"
                    y="515"
                    width="167"
                    height="10"
                    rx="5"
                    fill="#95603B"
                />

                <rect
                    x="803"
                    y="502"
                    width="125"
                    height="36"
                    rx="17"
                    fill="#D2A06A"
                    stroke="#95603B"
                    strokeWidth="3"
                />

                <path
                    d="M820 510 H910"
                    stroke="#E8BC87"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

            </g>

        </g>

    );
}

export default FailedBatchCounter;