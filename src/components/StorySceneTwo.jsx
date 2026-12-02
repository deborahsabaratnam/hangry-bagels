import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/StorySceneTwo.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-02.webp`;

function StorySceneTwo() {

    return (

        <section className="story-scene-two">

            {/* CHAPTER LABEL */}

            <p className="scene-two-label journey-reveal">
                02 / 06 — THE EXPERIMENT
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-two-composition">

                {/* CENTRED IMAGE */}

                <div className="scene-two-image-wrapper journey-image">

                    <img
                        className="scene-two-image"
                        src={sceneImage}
                        alt="The founder experimenting with homemade bagels in her kitchen"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* FLOATING WORD — MIX */}

                <div className="scene-two-word scene-two-mix journey-reveal">

                    <span>MIX.</span>

                </div>

                {/* FLOATING WORD — KNEAD */}

                <div className="scene-two-word scene-two-knead journey-reveal">

                    <span>KNEAD.</span>

                </div>

                {/* FLOATING WORD — BAKE */}

                <div className="scene-two-word scene-two-bake journey-reveal">

                    <span>BAKE.</span>

                </div>

                {/* CURVED ARROW — LEFT */}

                <div
                    className="scene-two-arrow arrow-left journey-reveal"
                    aria-hidden="true"
                >

                    <svg
                        viewBox="0 0 100 140"
                        fill="none"
                    >

                        <path
                            className="scene-two-arrow-path"
                            d="
                                M 65 8
                                C 10 35 8 85 58 119
                                M 36 117
                                L 58 119
                                L 54 97
                            "
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                    </svg>

                </div>

                {/* CURVED ARROW — RIGHT */}

                <div
                    className="scene-two-arrow arrow-right journey-reveal"
                    aria-hidden="true"
                >

                    <svg
                        viewBox="0 0 120 100"
                        fill="none"
                    >

                        <path
                            className="scene-two-arrow-path"
                            d="
                                M 8 75
                                C 30 15 75 12 105 46
                                M 82 44
                                L 105 46
                                L 101 23
                            "
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                    </svg>

                </div>

                {/* PLAYFUL QUESTION BUBBLE */}

                <div className="scene-two-bubble journey-reveal">

                    <div className="scene-two-bubble-floating">

                        {/* CLOUD SHAPE */}

                        <svg
                            className="scene-two-bubble-cloud"
                            viewBox="0 0 360 260"
                            aria-hidden="true"
                        >

                            <path
                                d="
                                    M 72,66
                                    C 85,8 163,0 205,42
                                    C 241,10 296,28 309,68
                                    C 371,78 375,145 328,169
                                    C 333,218 280,239 239,212
                                    C 202,261 128,249 104,205
                                    C 44,230 3,185 12,135
                                    C 17,99 39,76 72,66
                                    Z
                                "
                                fill="#D2E7D6"
                                stroke="#302219"
                                strokeWidth="2.5"
                                strokeLinejoin="round"
                            />

                        </svg>

                        {/* LARGE QUESTION TEXT */}

                        <div className="scene-two-bubble-text">

                            <span>HOW HARD</span>

                            <span>COULD IT BE?</span>

                        </div>

                    </div>

                </div>

                {/* DECORATIVE STAR ONE */}

                <div
                    className="scene-two-star star-one journey-reveal"
                    aria-hidden="true"
                >

                    <svg viewBox="0 0 60 60">

                        <path
                            d="
                                M30 0
                                Q32 27 60 30
                                Q32 33 30 60
                                Q27 33 0 30
                                Q27 27 30 0
                                Z
                            "
                            fill="currentColor"
                        />

                    </svg>

                </div>

                {/* DECORATIVE STAR TWO */}

                <div
                    className="scene-two-star star-two journey-reveal"
                    aria-hidden="true"
                >

                    <svg viewBox="0 0 60 60">

                        <path
                            d="
                                M30 0
                                Q32 27 60 30
                                Q32 33 30 60
                                Q27 33 0 30
                                Q27 27 30 0
                                Z
                            "
                            fill="currentColor"
                        />

                    </svg>

                </div>

                {/* DECORATIVE STAR THREE */}

                <div
                    className="scene-two-star star-three journey-reveal"
                    aria-hidden="true"
                >

                    <svg viewBox="0 0 60 60">

                        <path
                            d="
                                M30 0
                                Q32 27 60 30
                                Q32 33 30 60
                                Q27 33 0 30
                                Q27 27 30 0
                                Z
                            "
                            fill="currentColor"
                        />

                    </svg>

                </div>

            </div>

            {/* SUPPORTING DESCRIPTION */}

            <p className="scene-two-description journey-reveal">
                And so began her very first
                bagel-making experiment.
            </p>

            {/* CHAPTER PROGRESS */}

            <div className="scene-two-progress">

                <div className="scene-two-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>02 / 06</span>

                </div>

                <div className="scene-two-progress-track">

                    <div className="scene-two-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneTwo;