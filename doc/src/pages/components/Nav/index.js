import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import BaseNav from "./BaseNav";
import TabPlugin from "./TabPlugin";
import Tabs from "./Tabs";
import Pills from "./Pills";
import Underline from "./Underline";
import Alignment from "./Alignment";
import FillJustify from "./FillJustify";
import FlexUtilities from "./FlexUtilities";
import Accessibility from "./Accessibility";
import Menus from "./Menus";
import Css from "./Css";
import Usage from "./Usage";

function NavPage() {
    this.view(() => [
        { h1: { _: 'Nav' } },
        { p: { _: 'Use Nav to build lists of links with tabs, pills, underline styles, alignment options, vertical layouts, menus, and Bootstrap Tab plugin integration.' } },
        { [HowItWorks]: {} },
        { [BaseNav]: {} },
        { [TabPlugin]: {} },
        { [Tabs]: {} },
        { [Pills]: {} },
        { [Underline]: {} },
        { [Alignment]: {} },
        { [FillJustify]: {} },
        { [FlexUtilities]: {} },
        { [Accessibility]: {} },
        { [Menus]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(NavPage);
