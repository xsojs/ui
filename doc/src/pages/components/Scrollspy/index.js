import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import NestedNav from "./NestedNav";
import ListGroupExample from "./ListGroupExample";
import SimpleAnchors from "./SimpleAnchors";
import NonVisible from "./NonVisible";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function ScrollspyPage() {
    this.view(() => [
        { h1: { _: 'Scrollspy' } },
        { p: { _: 'Use Scrollspy to automatically update navigation or list group active states based on scroll position in a spied container.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [NestedNav]: {} },
        { [ListGroupExample]: {} },
        { [SimpleAnchors]: {} },
        { [NonVisible]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(ScrollspyPage);
