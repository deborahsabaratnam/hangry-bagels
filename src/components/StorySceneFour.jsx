import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/StorySceneFour.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-04.webp`;

function StorySceneFour() {

    return (

        <section className="story-scene-four">

            {/* CHAPTER LABEL */}

            <p className="scene-four-label journey-reveal">
                04 / 06 — THE FIRST DROP
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-four-composition">

                {/* MAIN IMAGE */}

                <div className="scene-four-image-wrapper journey-image">

                    <img
                        className="scene-four-image"
                        src={sceneImage}
                        alt="The Hangry Bagels founders serving customers at their roadside pop-up"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* FLOATING HEADLINE */}

                <h2
                    className="scene-four-headline"
                    aria-label="First drop"
                >

                    <span className="scene-four-word first-word journey-reveal">

                        <span>FIRST</span>

                    </span>

                    <span className="scene-four-word drop-word journey-reveal">

                        <span>DROP!</span>

                    </span>

                </h2>

                {/* HAND-DRAWN ARROW */}

                <div
                    className="scene-four-arrow journey-reveal"
                    aria-hidden="true"
                >

                    <svg
                        viewBox="0 0 140 110"
                        fill="none"
                    >

                        <path
                            d="
                                M 42 8
                                C 0 35 15 95 110 80
                                M 88 66
                                L 110 80
                                L 90 98
                            "
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                    </svg>

                </div>

                {/* SOLD OUT STAMP */}

                <div className="scene-four-stamp">

                    <div className="scene-four-stamp-floating">

                        <svg
                            className="scene-four-stamp-background"
                            viewBox="0 0 300 300"
                            aria-hidden="true"
                        >

                            {/* STAMP SHADOW */}

                            <circle
                                cx="155"
                                cy="157"
                                r="137"
                                fill="#302219"
                                opacity="0.1"
                            />

                            {/* OUTER CIRCLE */}

                            <circle
                                cx="150"
                                cy="150"
                                r="137"
                                fill="#D2E7D6"
                                stroke="#302219"
                                strokeWidth="4"
                            />

                            {/* INNER DASHED BORDER */}

                            <circle
                                cx="150"
                                cy="150"
                                r="124"
                                fill="none"
                                stroke="#302219"
                                strokeWidth="2"
                                strokeDasharray="4 5"
                            />

                        </svg>

                        {/* STAMP CONTENT */}

                        <div className="scene-four-stamp-content">

                            <span className="scene-four-stamp-brand">
                                HANGRY BAGELS
                            </span>

                            <strong className="scene-four-stamp-title">

                                <span>SOLD</span>

                                <span>OUT!</span>

                            </strong>

                            <span className="scene-four-stamp-caption">
                                IN HOURS
                            </span>

                        </div>

                    </div>

                </div>

                {/* CELEBRATORY STARS */}

                {[
                    'star-one',
                    'star-two',
                    'star-three',
                    'star-four',
                    'star-five',
                ].map((star) => (

                    <div
                        key={star}
                        className={
                            `scene-four-star ${star} journey-reveal`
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

            <p className="scene-four-description">

                A rocky start didn't stop her. With a little encouragement from Isitha, she took a chance on a roadside pop-up.

                <br />

                The response? Beyond expectations.

            </p>

            {/* CHAPTER PROGRESS */}

            <div className="scene-four-progress">

                <div className="scene-four-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>04 / 06</span>

                </div>

                <div className="scene-four-progress-track">

                    <div className="scene-four-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneFour;