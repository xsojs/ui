import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import TopControls from "./TopControls";
import BottomControls from "./BottomControls";
import Indicators from "./Indicators";
import CustomContent from "./CustomContent";
import OverlayControls from "./OverlayControls";
import Crossfade from "./Crossfade";
import MultipleItems from "./MultipleItems";
import Peeking from "./Peeking";
import VariableWidth from "./VariableWidth";
import Autoplay from "./Autoplay";
import IndividualIntervals from "./IndividualIntervals";
import EndBehavior from "./EndBehavior";
import DarkCarousel from "./DarkCarousel";
import Css from "./Css";
import Usage from "./Usage";

function CarouselPage() {
    this.view(() => [
        { h1: { _: 'Carousel' } },
        { p: { _: 'Use Carousel to cycle through slides with scroll-snap, controls, indicators, autoplay, and Bootstrap JavaScript behavior.' } },
        { [HowItWorks]: {} },
        { h3: { _: 'Examples' } },
        { [TopControls]: {} },
        { [BottomControls]: {} },
        { [Indicators]: {} },
        { [CustomContent]: {} },
        { h3: { _: 'Modifiers' } },
        { [OverlayControls]: {} },
        { [Crossfade]: {} },
        { h3: { _: 'Items' } },
        { [MultipleItems]: {} },
        { [Peeking]: {} },
        { [VariableWidth]: {} },
        { [Autoplay]: {} },
        { [IndividualIntervals]: {} },
        { [EndBehavior]: {} },
        { [DarkCarousel]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(CarouselPage);
