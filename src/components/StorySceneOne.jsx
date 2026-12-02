import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/StorySceneOne.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-01.webp`;

function StorySceneOne() {

    return (

        <section className="story-scene-one">

            {/* CHAPTER LABEL */}

            <p className="scene-one-label journey-reveal">
                01 / 06 — THE BEGINNING
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-one-composition">

                {/* CENTRED IMAGE */}

                <div className="scene-one-image-wrapper journey-image">

                    <img
                        className="scene-one-image"
                        src={sceneImage}
                        alt="A medical student imagining making bagels for her family"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* THOUGHT BUBBLE */}

                <div className="scene-one-thought journey-reveal">

                    <div className="scene-one-thought-floating">

                        {/* CLOUD SHAPE */}

                        <svg
                            className="scene-one-thought-cloud"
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

                        {/* BUBBLE TEXT */}

                        <div className="scene-one-thought-body">
                            I'm going to surprise my family
                            with homemade bagels!
                        </div>

                        {/* THOUGHT BUBBLE TRAIL */}

                        <span className="scene-one-thought-dot dot-one" />

                        <span className="scene-one-thought-dot dot-two" />

                        <span className="scene-one-thought-dot dot-three" />

                    </div>

                </div>

                {/* FLOATING TYPOGRAPHY */}

                <h2
                    className="scene-one-headline"
                    aria-label="One little idea"
                >

                    <span className="scene-one-word word-one journey-reveal">
                        <span>ONE</span>
                    </span>

                    <span className="scene-one-word word-two journey-reveal">
                        <span>LITTLE</span>
                    </span>

                    <span className="scene-one-word word-three journey-reveal">
                        <span>IDEA.</span>
                    </span>

                </h2>

                {/* DECORATIVE STAR ONE */}

                <div
                    className="scene-one-star star-one journey-reveal"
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
                    className="scene-one-star star-two journey-reveal"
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
                    className="scene-one-star star-three journey-reveal"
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

            <p className="scene-one-description journey-reveal">
                A medical student with a simple idea:
                treating her family to homemade bagels.
            </p>

            {/* CHAPTER PROGRESS */}

            <div className="scene-one-progress">

                <div className="scene-one-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>01 / 06</span>

                </div>

                <div className="scene-one-progress-track">

                    <div className="scene-one-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneOne;