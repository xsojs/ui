import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import NavTab from "./NavTab";
import Buttons from "./Buttons";
import Pills from "./Pills";
import VerticalPills from "./VerticalPills";
import ListGroups from "./ListGroups";
import HashLinks from "./HashLinks";
import Fade from "./Fade";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function TabPage() {
    this.view(() => [
        { h1: { _: 'Tab' } },
        { p: { _: 'Use Tab with Nav or ListGroup triggers to create toggleable content panes with keyboard navigation, ARIA state, hash links, and pane fade effects.' } },
        { [HowItWorks]: {} },
        { [NavTab]: {} },
        { [Buttons]: {} },
        { [Pills]: {} },
        { [VerticalPills]: {} },
        { [ListGroups]: {} },
        { [HashLinks]: {} },
        { [Fade]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(TabPage);
