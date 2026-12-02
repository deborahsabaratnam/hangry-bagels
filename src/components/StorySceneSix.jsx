import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/StorySceneSix.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-06.webp`;

const confettiColors = [
    '#F9D548',
    '#E58C9C',
    '#79AE88',
    '#E89B54',
    '#C65D4B',
];

const confettiPieces = Array.from(
    { length: 64 },
    (_, index) => ({

        id: index,

        color:
            confettiColors[
            index % confettiColors.length
            ],

        width: 6 + (index % 5) * 2,

        height: 10 + (index % 4) * 4,

        rounded: index % 4 === 0,

    })
);

function StorySceneSix() {

    return (

        <section className="story-scene-six">

            {/* CHAPTER LABEL */}

            <p className="scene-six-label journey-reveal">
                06 / 06 — THE CERTIFIED BAGELLERS
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-six-composition">

                {/* MAIN IMAGE */}

                <div className="scene-six-image-wrapper journey-image">

                    <img
                        className="scene-six-image"
                        src={sceneImage}
                        alt="The Hangry Bagels couple proudly standing beside their roadside pop-up car"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* FINAL HEADLINE */}

                <h2
                    className="scene-six-headline"
                    aria-label="From rock hard to rocking it"
                >

                    <span className="scene-six-word from-word journey-reveal">
                        <span>FROM</span>
                    </span>

                    <span className="scene-six-word rock-word journey-reveal">
                        <span>ROCK</span>
                    </span>

                    <span className="scene-six-word hard-word journey-reveal">
                        <span>HARD</span>
                    </span>

                    <span className="scene-six-word to-word journey-reveal">
                        <span>TO</span>
                    </span>

                    <span className="scene-six-word rocking-word journey-reveal">
                        <span>ROCKING</span>
                    </span>

                    <span className="scene-six-word it-word journey-reveal">
                        <span>IT!</span>
                    </span>

                </h2>

                {/* CERTIFICATION BADGE */}

                <div className="scene-six-badge">

                    <div className="scene-six-badge-floating">

                        <svg
                            className="scene-six-badge-background"
                            viewBox="0 0 340 380"
                            aria-hidden="true"
                        >

                            {/* CARAMEL RIBBONS */}

                            <path
                                d="
                                    M85 220
                                    L62 349
                                    L121 320
                                    L157 355
                                    L185 250
                                    Z
                                "
                                fill="#D6AE78"
                                stroke="#302219"
                                strokeWidth="3"
                                strokeLinejoin="round"
                            />

                            <path
                                d="
                                    M195 245
                                    L227 355
                                    L258 320
                                    L290 336
                                    L255 230
                                    Z
                                "
                                fill="#D6AE78"
                                stroke="#302219"
                                strokeWidth="3"
                                strokeLinejoin="round"
                            />

                            {/* BADGE SHADOW */}

                            <circle
                                cx="174"
                                cy="160"
                                r="142"
                                fill="#302219"
                                opacity="0.09"
                            />

                            {/* MAIN BADGE */}

                            <circle
                                cx="170"
                                cy="155"
                                r="142"
                                fill="#D2E7D6"
                                stroke="#302219"
                                strokeWidth="4"
                            />

                            {/* DASHED INNER BORDER */}

                            <circle
                                cx="170"
                                cy="155"
                                r="130"
                                fill="none"
                                stroke="#302219"
                                strokeWidth="1.5"
                                strokeDasharray="4 5"
                            />

                        </svg>

                        {/* TYPOGRAPHY ONLY */}

                        <div className="scene-six-badge-content">

                            <span className="scene-six-badge-official">

                                OFFICIALLY*

                            </span>

                            <strong className="scene-six-badge-title">

                                <span>CERTIFIED</span>

                                <span>BAGELLERS</span>

                            </strong>

                            <span
                                className="scene-six-badge-divider"
                                aria-hidden="true"
                            />

                            <span className="scene-six-badge-brand">

                                HANGRY BAGELS

                            </span>

                        </div>

                        <p className="scene-six-badge-footnote">

                            *Self-certified, of course.

                        </p>

                    </div>

                </div>

                {/* DECORATIVE STARS */}

                {[
                    'star-one',
                    'star-two',
                    'star-three',
                    'star-four',
                ].map((star) => (

                    <div
                        key={star}
                        className={
                            `scene-six-star ${star} journey-reveal`
                        }
                        aria-hidden="true"
                    >

                        <svg viewBox="0 0 60 60">

                            <path
                                d="M30 0 Q32 27 60 30
                                   Q32 33 30 60
                                   Q27 33 0 30
                                   Q27 27 30 0Z"
                                fill="currentColor"
                            />

                        </svg>

                    </div>

                ))}

            </div>

            {/* CELEBRATION CONFETTI */}

            <div
                className="scene-six-confetti-container"
                aria-hidden="true"
            >

                {confettiPieces.map((piece) => (

                    <span
                        key={piece.id}
                        className="scene-six-confetti"
                        style={{

                            backgroundColor: piece.color,

                            width: `${piece.width}px`,

                            height: `${piece.height}px`,

                            borderRadius:
                                piece.rounded ? '50%' : '2px',

                        }}
                    />

                ))}

            </div>

            {/* FINAL DESCRIPTION */}

            <p className="scene-six-description">

                Still learning, still chasing dreams,
                and now proudly calling themselves

                <strong> certified bagellers.</strong>

            </p>

            {/* PROGRESS BAR */}

            <div className="scene-six-progress">

                <div className="scene-six-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>06 / 06</span>

                </div>

                <div className="scene-six-progress-track">

                    <div className="scene-six-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneSix;