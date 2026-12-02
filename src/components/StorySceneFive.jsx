import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/StorySceneFive.css';

const sceneImage =
    `${import.meta.env.BASE_URL}images/story/scene-05.webp`;

const checklist = [
    'LISTEN.',
    'LEARN.',
    'IMPROVE.',
    'REPEAT.',
];

function StorySceneFive() {

    return (

        <section className="story-scene-five">

            {/* CHAPTER LABEL */}

            <p className="scene-five-label journey-reveal">
                05 / 06 — THE PURSUIT OF PERFECTION
            </p>

            {/* MAIN COMPOSITION */}

            <div className="scene-five-composition">

                {/* MAIN IMAGE */}

                <div className="scene-five-image-wrapper journey-image">

                    <img
                        className="scene-five-image"
                        src={sceneImage}
                        alt="The Hangry Bagels team continuously improving their bagel recipe"
                        loading="eager"
                        decoding="async"
                        onLoad={() => ScrollTrigger.refresh()}
                    />

                </div>

                {/* RECIPE NOTEBOOK */}

                <div className="scene-five-notebook journey-reveal">

                    <div className="scene-five-notebook-floating">

                        {/* NOTEBOOK BINDING */}

                        <div
                            className="scene-five-binding"
                            aria-hidden="true"
                        >

                            {Array.from(
                                { length: 7 },
                                (_, index) => (
                                    <span key={index} />
                                )
                            )}

                        </div>

                        {/* NOTEBOOK CONTENT */}

                        <div className="scene-five-notebook-content">

                            <p className="scene-five-notebook-title">
                                THE RECIPE
                            </p>

                            <div className="scene-five-checklist">

                                {checklist.map((item) => (

                                    <div
                                        className="scene-five-checklist-row"
                                        key={item}
                                    >

                                        <div className="scene-five-checkbox">

                                            <svg
                                                viewBox="0 0 40 40"
                                                aria-hidden="true"
                                            >

                                                <path
                                                    className="scene-five-checkmark"
                                                    d="M8 20 L17 29 L33 10"
                                                    fill="none"
                                                    stroke="#416653"
                                                    strokeWidth="5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    pathLength="1"
                                                />

                                            </svg>

                                        </div>

                                        <span>{item}</span>

                                    </div>

                                ))}

                            </div>

                            <span className="scene-five-notebook-footer">
                                A little better every time.
                            </span>

                        </div>

                    </div>

                </div>

                {/* MAIN HEADLINE */}

                <h2
                    className="scene-five-headline"
                    aria-label="Better with every bite"
                >

                    <span className="scene-five-word better-word">
                        <span>BETTER</span>
                    </span>

                    <span className="scene-five-word with-word">
                        <span>WITH</span>
                    </span>

                    <span className="scene-five-word every-word">
                        <span>EVERY</span>
                    </span>

                    <span className="scene-five-word bite-word">
                        <span>BITE.</span>
                    </span>

                </h2>

                {/* HAND-DRAWN ARROW */}

                <div
                    className="scene-five-arrow journey-reveal"
                    aria-hidden="true"
                >

                    <svg viewBox="0 0 140 100" fill="none">

                        <path
                            d="M10 10 C15 70 65 90 120 45
                               M95 45 L120 45 L114 70"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                    </svg>

                </div>

                {/* DECORATIVE STARS */}

                {[
                    'star-one',
                    'star-two',
                    'star-three',
                ].map((star) => (

                    <div
                        key={star}
                        className={
                            `scene-five-star ${star} journey-reveal`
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

            {/* DESCRIPTION */}

            <p className="scene-five-description">

                Every bit of feedback, every little adjustment
                and every new batch brought her closer to
                the bagels she dreamed of making.

            </p>

            {/* PROGRESS BAR */}

            <div className="scene-five-progress">

                <div className="scene-five-progress-labels">

                    <span>THE HANGRY JOURNEY</span>

                    <span>05 / 06</span>

                </div>

                <div className="scene-five-progress-track">

                    <div className="scene-five-progress-fill" />

                </div>

            </div>

        </section>

    );
}

export default StorySceneFive;