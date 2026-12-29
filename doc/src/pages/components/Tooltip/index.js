import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Links from "./Links";
import Placement from "./Placement";
import ResponsivePlacement from "./ResponsivePlacement";
import Html from "./Html";
import Interactive from "./Interactive";
import CustomTooltip from "./CustomTooltip";
import Container from "./Container";
import DisabledElements from "./DisabledElements";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function TooltipPage() {
    this.view(() => [
        { h1: { _: 'Tooltips' } },
        { p: { _: 'Use Tooltip to show custom, CSS-variable-themed tooltips powered by Floating UI, with configurable placement, triggers, HTML content, and custom classes.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Links]: {} },
        { [Placement]: {} },
        { [ResponsivePlacement]: {} },
        { [Html]: {} },
        { [Interactive]: {} },
        { [CustomTooltip]: {} },
        { [Container]: {} },
        { [DisabledElements]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(TooltipPage);
