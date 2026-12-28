import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Tabs from "./Tabs";
import Underline from "./Underline";
import KeepItems from "./KeepItems";
import DisabledItems from "./DisabledItems";
import InNavbar from "./InNavbar";
import Menus from "./Menus";
import Customize from "./Customize";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function NavOverflowPage() {
    this.view(() => [
        { h1: { _: 'Nav overflow' } },
        { p: { _: 'Use Nav.Overflow to automatically collapse navigation items into a More menu when space is limited using the Priority+ pattern.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Tabs]: {} },
        { [Underline]: {} },
        { [KeepItems]: {} },
        { [DisabledItems]: {} },
        { [InNavbar]: {} },
        { [Menus]: {} },
        { [Customize]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(NavOverflowPage);
