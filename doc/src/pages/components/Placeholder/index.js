import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Basic from "./Basic";
import Width from "./Width";
import Color from "./Color";
import Sizing from "./Sizing";
import Animation from "./Animation";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function PlaceholderPage() {
    this.view(() => [
        { h1: { _: 'Placeholder' } },
        { p: { _: 'Use Placeholder to create loading placeholders and skeleton loaders for components or pages while content is loading.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Basic]: {} },
        { [Width]: {} },
        { [Color]: {} },
        { [Sizing]: {} },
        { [Animation]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(PlaceholderPage);
