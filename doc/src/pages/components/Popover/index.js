import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Placement from "./Placement";
import ResponsivePlacement from "./ResponsivePlacement";
import Html from "./Html";
import CustomContainer from "./CustomContainer";
import CustomPopover from "./CustomPopover";
import Dismissible from "./Dismissible";
import DisabledElements from "./DisabledElements";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function PopoverPage() {
    this.view(() => [
        { h1: { _: 'Popover' } },
        { p: { _: 'Use Popover to display contextual overlays with custom title and content triggered by click, hover, or focus.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Placement]: {} },
        { [ResponsivePlacement]: {} },
        { [Html]: {} },
        { [CustomContainer]: {} },
        { [CustomPopover]: {} },
        { [Dismissible]: {} },
        { [DisabledElements]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(PopoverPage);
