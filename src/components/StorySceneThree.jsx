import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/StorySceneThree.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-03.webp`;

function StorySceneThree() {

    return (

        <section className="story-scene-three">

            {/* CHAPTER LABEL */}

            <p className="scene-three-label journey-reveal">
                03 / 06 — THE REALITY CHECK
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-three-composition">

                {/* MAIN IMAGE */}

                <div className="scene-three-image-wrapper journey-image">

                    <img
                        className="scene-three-image"
                        src={sceneImage}
                        alt="The founder discovering that her homemade bagels have turned rock hard"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* ANIMATED ANALOGUE CLOCK */}

                <div
                    className="scene-three-clock journey-reveal"
                    role="img"
                    aria-label="An animated clock representing three elapsed hours"
                >

                    <div className="scene-three-clock-floating">

                        <svg
                            viewBox="0 0 300 300"
                            aria-hidden="true"
                        >

                            {/* CLOCK SHADOW */}

                            <circle
                                cx="155"
                                cy="158"
                                r="133"
                                fill="#302219"
                                opacity="0.09"
                            />

                            {/* OUTER CLOCK BODY */}

                            <circle
                                cx="150"
                                cy="150"
                                r="133"
                                fill="#D2E7D6"
                                stroke="#302219"
                                strokeWidth="5"
                            />

                            {/* INNER CLOCK FACE */}

                            <circle
                                cx="150"
                                cy="150"
                                r="117"
                                fill="#FFF9EF"
                                stroke="#302219"
                                strokeWidth="2"
                            />

                            {/* MINUTE MARKERS */}

                            {Array.from(
                                { length: 60 },
                                (_, index) => {

                                    const angle =
                                        index * Math.PI / 30;

                                    const innerRadius =
                                        index % 5 === 0
                                            ? 101
                                            : 109;

                                    return (

                                        <line
                                            key={index}
                                            x1={
                                                150 +
                                                Math.sin(angle) *
                                                innerRadius
                                            }
                                            y1={
                                                150 -
                                                Math.cos(angle) *
                                                innerRadius
                                            }
                                            x2={
                                                150 +
                                                Math.sin(angle) * 113
                                            }
                                            y2={
                                                150 -
                                                Math.cos(angle) * 113
                                            }
                                            stroke="#302219"
                                            strokeWidth={
                                                index % 5 === 0
                                                    ? 3
                                                    : 1
                                            }
                                        />

                                    );

                                }
                            )}

                            {/* CLOCK NUMBERS */}

                            {Array.from(
                                { length: 12 },
                                (_, index) => {

                                    const number = index + 1;

                                    const angle =
                                        number * Math.PI / 6;

                                    return (

                                        <text
                                            key={number}
                                            x={
                                                150 +
                                                Math.sin(angle) * 86
                                            }
                                            y={
                                                150 -
                                                Math.cos(angle) * 86
                                            }
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            fill="#302219"
                                            fontSize="17"
                                            fontWeight="700"
                                        >
                                            {number}
                                        </text>

                                    );

                                }
                            )}

                            {/* HOUR HAND */}

                            <g
                                className="scene-three-hour-hand"
                                transform="rotate(0 150 150)"
                            >
                                <line
                                    x1="150"
                                    y1="150"
                                    x2="150"
                                    y2="92"
                                    stroke="#302219"
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                />
                            </g>

                            {/* MINUTE HAND */}

                            <g
                                className="scene-three-minute-hand"
                                transform="rotate(0 150 150)"
                            >
                                <line
                                    x1="150"
                                    y1="150"
                                    x2="150"
                                    y2="62"
                                    stroke="#302219"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                            </g>

                            {/* CLOCK CENTRE */}

                            <circle
                                cx="150"
                                cy="150"
                                r="9"
                                fill="#D6AE78"
                                stroke="#302219"
                                strokeWidth="2"
                            />

                        </svg>

                    </div>

                </div>

                {/* ROCK HARD TYPOGRAPHY */}

                <div className="scene-three-impact">

                    <h2
                        className="scene-three-headline"
                        aria-label="Rock hard"
                    >

                        <span className="scene-three-rock">
                            ROCK
                        </span>

                        <span className="scene-three-hard">
                            HARD!
                        </span>

                    </h2>

                    {/* HAND-DRAWN IMPACT LINES */}

                    <svg
                        className="scene-three-impact-lines"
                        viewBox="0 0 300 280"
                        fill="none"
                        aria-hidden="true"
                    >

                        <g
                            stroke="#D6AE78"
                            strokeWidth="6"
                            strokeLinecap="round"
                        >

                            <path d="M45 45 L25 18" />

                            <path d="M115 25 L110 4" />

                            <path d="M185 25 L195 4" />

                            <path d="M255 45 L278 20" />

                            <path d="M35 235 L12 255" />

                            <path d="M110 255 L105 275" />

                            <path d="M190 255 L200 275" />

                            <path d="M265 230 L290 250" />

                        </g>

                    </svg>

                </div>

                {/* DECORATIVE STARS */}

                {['star-one', 'star-two'].map((star) => (

                    <div
                        key={star}
                        className={
                            `scene-three-star ${star} journey-reveal`
                        }
                        aria-hidden="true"
                    >

                        <svg viewBox="0 0 60 60">

                            <path
                                d="M30 0 Q32 27 60 30 Q32 33 30 60 Q27 33 0 30 Q27 27 30 0Z"
                                fill="currentColor"
                            />

                        </svg>

                    </div>

                ))}

            </div>

            {/* SUPPORTING DESCRIPTION */}

            <p className="scene-three-description">
                Her family waited patiently.
                The result? Bagels as hard as rocks.
            </p>

            {/* CHAPTER PROGRESS */}

            <div className="scene-three-progress">

                <div className="scene-three-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>03 / 06</span>

                </div>

                <div className="scene-three-progress-track">

                    <div className="scene-three-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneThree;