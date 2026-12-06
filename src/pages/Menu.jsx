
import {
    useState,
    useRef,
    useEffect,
    useLayoutEffect,
} from 'react';

import gsap from 'gsap';

import bagelMenu from '../data/bagelMenu';
import '../styles/Menu.css';

const TOTAL = bagelMenu.length;
const AUTOPLAY_DELAY = 5000;

const wrapIndex = (index) =>
    ((index % TOTAL) + TOTAL) % TOTAL;

/* ========================================
   RADIAL NAVIGATION
======================================== */

function RadialNavigation({ activeIndex, onSelect }) {

    const offsets = [-2, -1, 0, 1, 2];

    return (
        <div className="bagel-radial-navigation">

            <div
                className="bagel-radial-guide"
                aria-hidden="true"
            />

            {offsets.map((offset) => {

                const index = wrapIndex(
                    activeIndex + offset
                );

                const bagel = bagelMenu[index];

                const angle = offset * 30;
                const radians = angle * Math.PI / 180;

                const x = 50 + 50 * Math.sin(radians);
                const y = 100 - 100 * Math.cos(radians);

                return (
                    <button
                        key={bagel.id}
                        type="button"
                        className={`bagel-radial-label ${offset === 0 ? 'is-active' : ''
                            }`}
                        style={{
                            '--label-x': `${x}%`,
                            '--label-y': `${y}%`,
                            '--label-angle': `${angle}deg`,
                        }}
                        onClick={() => onSelect(index)}
                        aria-label={`View ${bagel.name}`}
                        aria-pressed={offset === 0}
                    >
                        {bagel.shortName}
                    </button>
                );
            })}

        </div>
    );
}

/* ========================================
   BAGEL SHOWCASE
======================================== */

function BagelShowcase({
    activeIndex,
    direction,
    reducedMotion,
}) {

    const containerRef = useRef(null);
    const previousIndex = useRef(activeIndex);

    useLayoutEffect(() => {

        const images = Array.from(
            containerRef.current.querySelectorAll(
                '.bagel-product-image'
            )
        );

        const previous = previousIndex.current;
        const incoming = images[activeIndex];

        gsap.killTweensOf(images);

        if (
            reducedMotion ||
            previous === activeIndex
        ) {

            gsap.set(images, {
                opacity: 0,
                rotation: 0,
                scale: 1,
            });

            gsap.set(incoming, {
                opacity: 1,
            });

        } else {

            const outgoing = images[previous];

            images.forEach((image, index) => {

                if (
                    index !== previous &&
                    index !== activeIndex
                ) {
                    gsap.set(image, {
                        opacity: 0,
                    });
                }

            });

            gsap.to(outgoing, {
                rotation: direction * -40,
                opacity: 0,
                scale: 0.97,
                duration: 0.65,
                ease: 'power2.inOut',
            });

            gsap.fromTo(
                incoming,
                {
                    rotation: direction * 40,
                    opacity: 0,
                    scale: 0.97,
                },
                {
                    rotation: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                }
            );
        }

        previousIndex.current = activeIndex;

        return () => {
            gsap.killTweensOf(images);
        };

    }, [activeIndex, direction, reducedMotion]);

    return (
        <div
            ref={containerRef}
            className="bagel-product-visual"
        >
            {bagelMenu.map((bagel, index) => (

                <img
                    key={bagel.id}
                    src={bagel.image}
                    alt={
                        index === activeIndex
                            ? bagel.name
                            : ''
                    }
                    aria-hidden={index !== activeIndex}
                    className="bagel-product-image"
                    fetchPriority={
                        index === 0 ? 'high' : 'auto'
                    }
                    decoding="async"
                    draggable={false}
                    style={{
                        opacity: index === 0 ? 1 : 0,
                    }}
                />

            ))}
        </div>
    );
}

/* ========================================
   FLOATING INGREDIENTS
======================================== */


/* ========================================
   FLOATING INGREDIENTS
======================================== */

const ingredientPositions = [
    { x: 8, y: 12, size: 75, rotation: -25 },
    { x: 91, y: 15, size: 90, rotation: 35 },
    { x: 17, y: 35, size: 60, rotation: 50 },
    { x: 83, y: 40, size: 70, rotation: -35 },
    { x: 5, y: 62, size: 95, rotation: 20 },
    { x: 94, y: 65, size: 80, rotation: -45 },
    { x: 22, y: 78, size: 65, rotation: 70 },
    { x: 78, y: 80, size: 75, rotation: -60 },
    { x: 13, y: 90, size: 50, rotation: 15 },
    { x: 88, y: 91, size: 55, rotation: -20 },
    { x: 27, y: 17, size: 45, rotation: 40 },
    { x: 73, y: 22, size: 50, rotation: -50 },
];

/* Seed-specific quantities and sizes */

const seedConfigurations = {
    'pumpkin-seed': {
        count: 12,
        minSize: 30,
        maxSize: 75,
    },

    'sesame-seed': {
        count: 18,
        minSize: 16,
        maxSize: 38,
    },

    'poppy-seed': {
        count: 32,
        minSize: 5,
        maxSize: 10,
    },
};
/* ========================================
   SPECIALITY INGREDIENT CONFIGURATIONS
======================================== */

const specialityConfigurations = {

    'cheddar-jalapeno': [

        {
            type: 'cheddar',
            count: 5,
            minSize: 35,
            maxSize: 55,
        },

        {
            type: 'jalapeno',
            count: 5,
            minSize: 25,
            maxSize: 40,
        },

    ],
    'everything-kinda': [

        {
            type: 'sesame',
            count: 8,
            minSize: 12,
            maxSize: 24,
        },

        {
            type: 'poppy',
            count: 12,
            minSize: 5,
            maxSize: 10,
        },

        {
            type: 'onion',
            count: 6,
            minSize: 18,
            maxSize: 32,
        },

        {
            type: 'garlic',
            count: 6,
            minSize: 20,
            maxSize: 35,
        },

    ],

    'spicy-cheddar-herb': [

        {
            type: 'cheddar',
            count: 5,
            minSize: 35,
            maxSize: 55,
        },

        {
            type: 'chilli',
            count: 7,
            minSize: 12,
            maxSize: 22,
        },

        {
            type: 'herbs',
            count: 7,
            minSize: 10,
            maxSize: 20,
        },

    ],

    'cinnamon-crunch': [

        {
            type: 'cinnamon',
            count: 4,
            minSize: 50,
            maxSize: 75,
        },

        {
            type: 'cinnamon-crunch',
            count: 8,
            minSize: 15,
            maxSize: 30,
        },

    ],

};

/* Predictable variation without random repositioning */

function seededRandom(seed) {
    const value = Math.sin(seed * 127.1 + 311.7)
        * 43758.5453;

    return value - Math.floor(value);
}

/* ========================================
   GENERATE INGREDIENT POSITIONS
======================================== */

function createIngredientItems(bagel) {

    if (!bagel.ingredients.length) {
        return [];
    }

    const configuration =
        seedConfigurations[bagel.id];

    const speciality =
        specialityConfigurations[bagel.id];


    /* ========================================
       SPECIALITY BAGEL INGREDIENTS
    ======================================== */

    if (speciality) {

        const groups = speciality.map(
            (group, groupIndex) => {

                const sources =
                    bagel.ingredients.filter(
                        ingredient =>
                            ingredient.includes(`/${group.type}/`) ||
                            ingredient.includes(`/toppings/${group.type}-`)
                    );

                if (!sources.length) {
                    return [];
                }

                return Array.from(
                    { length: group.count },

                    (_, index) => {

                        const seed =
                            groupIndex * 100 + index;

                        const size =
                            group.minSize +
                            seededRandom(seed + 101) *
                            (
                                group.maxSize -
                                group.minSize
                            );

                        return {

                            src: sources[
                                index % sources.length
                            ],

                            size,

                            rotation:
                                seededRandom(seed + 151)
                                * 360 - 180,

                            duration:
                                4 +
                                seededRandom(seed + 201)
                                * 3,

                            delay:
                                -seededRandom(seed + 251)
                                * 6,

                            enterDelay:
                                seededRandom(seed + 301)
                                * 0.35,

                            isSeed: false,

                            isSpeciality: true,

                            ingredientType: group.type,

                        };

                    }
                );

            }
        );


        /* Interleave different ingredient types */

        const items = [];

        const maxCount = Math.max(
            ...groups.map(group => group.length)
        );

        for (
            let index = 0;
            index < maxCount;
            index++
        ) {

            groups.forEach(group => {

                if (group[index]) {

                    items.push(group[index]);

                }

            });

        }


        /* Distribute ingredients across both sides */

        return items.map((item, index) => {

            const isLeft = index % 2 === 0;

            const sideIndex =
                Math.floor(index / 2);

            const itemsPerSide =
                Math.ceil(items.length / 2);

            const horizontalVariation =
                seededRandom(index + 411);

            const verticalVariation =
                seededRandom(index + 451);

            const x = isLeft
                ? 5 + horizontalVariation * 18
                : 77 + horizontalVariation * 18;

            const y =
                8 +
                (
                    (
                        sideIndex +
                        verticalVariation
                    ) / itemsPerSide
                ) * 80;

            return {

                ...item,

                x,
                y,

            };

        });

    }


    /* ========================================
       STANDARD INGREDIENTS
       Plain and Everything-Kinda
    ======================================== */

    if (!configuration) {

        return bagel.ingredients.map(
            (ingredient, index) => ({

                src: ingredient,

                ...ingredientPositions[
                index % ingredientPositions.length
                ],

                duration: 4 + (index % 4),

                delay: index * -0.65,

                enterDelay: index * 0.055,

                isSeed: false,

                isSpeciality: false,

            })
        );

    }


    /* ========================================
       EXISTING SEED DISTRIBUTION
    ======================================== */

    return Array.from(

        { length: configuration.count },

        (_, index) => {

            const isLeft = index % 2 === 0;

            const sideIndex =
                Math.floor(index / 2);

            const itemsPerSide =
                Math.ceil(configuration.count / 2);

            const horizontalVariation =
                seededRandom(index + 11);

            const verticalVariation =
                seededRandom(index + 51);

            const sizeVariation =
                seededRandom(index + 101);

            const rotationVariation =
                seededRandom(index + 151);

            const size =
                configuration.minSize +
                sizeVariation *
                (
                    configuration.maxSize -
                    configuration.minSize
                );

            const x = isLeft
                ? 4 + horizontalVariation * 19
                : 77 + horizontalVariation * 19;

            const y =
                7 +
                (
                    (
                        sideIndex +
                        verticalVariation
                    ) / itemsPerSide
                ) * 82;

            return {

                src: bagel.ingredients[
                    index % bagel.ingredients.length
                ],

                x,
                y,
                size,

                rotation:
                    rotationVariation * 360 - 180,

                duration:
                    3.5 +
                    seededRandom(index + 201) * 4,

                delay:
                    -seededRandom(index + 251) * 6,

                enterDelay:
                    seededRandom(index + 301) * 0.35,

                isSeed: true,

                isSpeciality: false,

            };

        }

    );

}

/* Prepare all ingredient layouts once */

const ingredientLayouts = bagelMenu.map(
    bagel => createIngredientItems(bagel)
);

/* Ingredient component */

function IngredientDecorations({ activeIndex }) {

    return (
        <div
            className="bagel-ingredients"
            aria-hidden="true"
        >

            {bagelMenu.map((bagel, bagelIndex) => (

                <div
                    key={bagel.id}
                    className={`ingredient-layer ${bagelIndex === activeIndex
                        ? 'is-active'
                        : ''
                        }`}
                >

                    {ingredientLayouts[bagelIndex].map(
                        (item, index) => (

                            <div
                                key={`${bagel.id}-${index}`}

                                className={`
    floating-ingredient
    ${item.isSeed ? 'floating-seed' : ''}
    ${item.isSpeciality ? 'floating-speciality' : ''}
    ${item.ingredientType
                                        ? `ingredient-${item.ingredientType}`
                                        : ''}
`}

                                style={{

                                    '--ingredient-x':
                                        `${item.x}%`,

                                    '--ingredient-y':
                                        `${item.y}%`,

                                    '--ingredient-size':
                                        `${item.size}px`,

                                    '--ingredient-rotation':
                                        `${item.rotation}deg`,

                                    '--float-duration':
                                        `${item.duration}s`,

                                    '--float-delay':
                                        `${item.delay}s`,

                                    '--enter-delay':
                                        `${item.enterDelay}s`,

                                    '--enter-x':
                                        item.x < 50
                                            ? '-80px'
                                            : '80px',
                                }}
                            >

                                <img
                                    src={item.src}
                                    alt=""
                                    draggable={false}
                                    decoding="async"
                                />

                            </div>
                        )
                    )}

                </div>

            ))}

        </div>
    );
}


/* ========================================
   PRODUCT INFORMATION
======================================== */

function ProductInformation({
    bagel,
    reducedMotion,
}) {

    const infoRef = useRef(null);

    useLayoutEffect(() => {

        if (reducedMotion) return;

        const context = gsap.context(() => {

            gsap.fromTo(
                infoRef.current.children,
                {
                    opacity: 0,
                    y: 15,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.065,
                    ease: 'power3.out',
                }
            );

        }, infoRef);

        return () => context.revert();

    }, [bagel.id, reducedMotion]);

    return (
        <div
            ref={infoRef}
            className="bagel-product-info"
        >
            <span className="bagel-product-category">
                {bagel.category}
            </span>

            <h2>{bagel.name}</h2>

            <p>{bagel.description}</p>

            <span className="bagel-product-price">
                LKR {bagel.price}
            </span>
        </div>
    );
}

/* ========================================
   CAROUSEL CONTROLS
======================================== */

function MenuControls({
    activeIndex,
    onPrevious,
    onNext,
    onSelect,
    isPlaying,
    onTogglePlay,
}) {

    return (
        <div className="bagel-menu-controls">

            <button
                type="button"
                className="bagel-arrow bagel-arrow-prev"
                onClick={onPrevious}
                aria-label="Previous bagel"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M19 12H5M11 6L5 12L11 18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            <button
                type="button"
                className="bagel-arrow bagel-arrow-next"
                onClick={onNext}
                aria-label="Next bagel"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M5 12H19M13 6L19 12L13 18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>

            <div className="bagel-pagination">

                <span className="bagel-slide-number">
                    {String(activeIndex + 1).padStart(2, '0')}
                    <span> / </span>
                    {String(TOTAL).padStart(2, '0')}
                </span>

                <div className="bagel-pagination-dots">

                    {bagelMenu.map((bagel, index) => (

                        <button
                            key={bagel.id}
                            type="button"
                            className={`bagel-pagination-dot ${index === activeIndex
                                ? 'is-active'
                                : ''
                                }`}
                            onClick={() => onSelect(index)}
                            aria-label={`View ${bagel.name}`}
                            aria-pressed={index === activeIndex}
                        />

                    ))}

                </div>

                <button
                    type="button"
                    className="bagel-play-button"
                    onClick={onTogglePlay}
                    aria-label={
                        isPlaying
                            ? 'Pause autoplay'
                            : 'Start autoplay'
                    }
                >
                    {isPlaying ? (

                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <rect
                                x="8"
                                y="5"
                                width="3"
                                height="14"
                                rx="1"
                            />
                            <rect
                                x="14"
                                y="5"
                                width="3"
                                height="14"
                                rx="1"
                            />
                        </svg>

                    ) : (

                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M8 5L19 12L8 19Z" />
                        </svg>

                    )}
                </button>

            </div>

        </div>
    );
}

/* ========================================
   MAIN MENU PAGE
======================================== */

function Menu() {

    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    const [reducedMotion, setReducedMotion] =
        useState(() =>
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        );

    const [isPlaying, setIsPlaying] =
        useState(() =>
            !window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        );

    const [isInteracting, setIsInteracting] =
        useState(false);

    const [isVisible, setIsVisible] = useState(true);

    const touchStart = useRef(null);
    const sectionRef = useRef(null);

    const bagel = bagelMenu[activeIndex];

    /* Reduced motion preference */

    useEffect(() => {

        const media = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        const handleChange = (event) => {

            setReducedMotion(event.matches);

            if (event.matches) {
                setIsPlaying(false);
            }
        };

        media.addEventListener('change', handleChange);

        return () => {
            media.removeEventListener(
                'change',
                handleChange
            );
        };

    }, []);

    /* Pause when carousel is outside the viewport */

    useEffect(() => {

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.4,
            }
        );

        observer.observe(sectionRef.current);

        return () => observer.disconnect();

    }, []);

    /* Autoplay */

    useEffect(() => {

        if (
            !isPlaying ||
            isInteracting ||
            !isVisible
        ) return;

        const timer = window.setTimeout(() => {

            setDirection(1);

            setActiveIndex(previous =>
                wrapIndex(previous + 1)
            );

        }, AUTOPLAY_DELAY);

        return () => window.clearTimeout(timer);

    }, [
        activeIndex,
        isPlaying,
        isInteracting,
        isVisible,
    ]);

    /* Navigation */

    const nextBagel = () => {

        setDirection(1);

        setActiveIndex(previous =>
            wrapIndex(previous + 1)
        );
    };

    const previousBagel = () => {

        setDirection(-1);

        setActiveIndex(previous =>
            wrapIndex(previous - 1)
        );
    };

    const selectBagel = (index) => {

        if (index === activeIndex) return;

        const forward = wrapIndex(
            index - activeIndex
        );

        const backward = wrapIndex(
            activeIndex - index
        );

        setDirection(
            forward <= backward ? 1 : -1
        );

        setActiveIndex(index);
    };

    /* Mobile swipe */

    const handleTouchStart = (event) => {

        touchStart.current = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
        };

    };

    const handleTouchEnd = (event) => {

        if (!touchStart.current) return;

        const deltaX =
            touchStart.current.x -
            event.changedTouches[0].clientX;

        const deltaY =
            touchStart.current.y -
            event.changedTouches[0].clientY;

        if (
            Math.abs(deltaX) > 50 &&
            Math.abs(deltaX) > Math.abs(deltaY)
        ) {

            if (deltaX > 0) {
                nextBagel();
            } else {
                previousBagel();
            }

        }

        touchStart.current = null;
    };

    return (
        <main className="menu-page">

            <section
                ref={sectionRef}
                className="bagel-collection"
                aria-labelledby="bagel-collection-title"
            >

                <div className="bagel-collection-heading">

                    <span className="bagel-collection-eyebrow">
                        FIND YOUR FAVOURITE
                    </span>

                    <h1 id="bagel-collection-title">
                        THE BAGEL COLLECTION
                    </h1>

                </div>

                <div
                    className="bagel-collection-stage"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onTouchCancel={() => {
                        touchStart.current = null;
                    }}
                    onFocusCapture={() => {
                        setIsInteracting(true);
                    }}
                    onBlurCapture={(event) => {
                        if (
                            !event.currentTarget.contains(
                                event.relatedTarget
                            )
                        ) {
                            setIsInteracting(false);
                        }
                    }}
                    onKeyDown={(event) => {

                        if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            nextBagel();
                        }

                        if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            previousBagel();
                        }

                    }}
                >

                    <IngredientDecorations
                        activeIndex={activeIndex}
                    />

                    <RadialNavigation
                        activeIndex={activeIndex}
                        onSelect={selectBagel}
                    />

                    <ProductInformation
                        bagel={bagel}
                        reducedMotion={reducedMotion}
                    />

                    <BagelShowcase
                        activeIndex={activeIndex}
                        direction={direction}
                        reducedMotion={reducedMotion}
                    />

                    <MenuControls
                        activeIndex={activeIndex}
                        onPrevious={previousBagel}
                        onNext={nextBagel}
                        onSelect={selectBagel}
                        isPlaying={isPlaying}
                        onTogglePlay={() =>
                            setIsPlaying(previous => !previous)
                        }
                    />

                    <span
                        className="menu-screen-reader"
                        aria-live={
                            isPlaying ? 'off' : 'polite'
                        }
                    >
                        {bagel.name}, LKR {bagel.price}
                    </span>

                </div>

            </section>

        </main>
    );
}

export default Menu;
