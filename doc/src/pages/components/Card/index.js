import com from '@xso/com';

import Examples from "./Examples";
import HowItWorks from "./HowItWorks";
import ContentTypes from "./ContentTypes";
import Width from "./Width";
import Navigation from "./Navigation";
import MediaImages from "./MediaImages";
import CardRow from "./CardRow";
import ThemeVariants from "./ThemeVariants";
import Translucent from "./Translucent";
import CardLayout from "./CardLayout";
import Css from "./Css";

function CardPage() {
    this.view(() => [
        { h1: { _: 'Cards' } },
        { p: { _: 'Use Card as a flexible content container with optional headers, footers, images, list groups, and theme variants.' } },
        { [Examples]: {} },
        { [HowItWorks]: {} },
        { [ContentTypes]: {} },
        { [Width]: {} },
        { [Navigation]: {} },
        { [MediaImages]: {} },
        { [CardRow]: {} },
        { [ThemeVariants]: {} },
        { [Translucent]: {} },
        { [CardLayout]: {} },
        { [Css]: {} },
    ]);
}

export default com(CardPage);
