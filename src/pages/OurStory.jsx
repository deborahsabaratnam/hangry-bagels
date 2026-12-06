import { useRef } from 'react';

import StoryIntro from '../components/StoryIntro';
import StoryJourney from '../components/StoryJourney';

import '../styles/OurStory.css';

function OurStory() {

    const backgroundRef = useRef(null);

    return (

        <main className="our-story">

            {/* Shared stationary background */}

            <div
                className="story-shared-background"
                ref={backgroundRef}
                aria-hidden="true"
            />

            {/* Story content */}

            <StoryIntro />

            <StoryJourney
                backgroundRef={backgroundRef}
            />

        </main>

    );
}

export default OurStory;