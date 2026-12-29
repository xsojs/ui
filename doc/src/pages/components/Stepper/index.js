import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Basic from "./Basic";
import Responsive from "./Responsive";
import Gap from "./Gap";
import Variants from "./Variants";
import Overflow from "./Overflow";
import Complex from "./Complex";
import Alignment from "./Alignment";
import Anchors from "./Anchors";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function StepperPage() {
    this.view(() => [
        { h1: { _: 'Stepper' } },
        { p: { _: 'Use Stepper to display timelines, wizards, or step-by-step progress with vertical and horizontal layouts, responsive container-query variants, themes, overflow scrolling, complex step content, and anchors or buttons.' } },
        { [HowItWorks]: {} },
        { [Basic]: {} },
        { [Responsive]: {} },
        { [Gap]: {} },
        { [Variants]: {} },
        { [Overflow]: {} },
        { [Complex]: {} },
        { [Alignment]: {} },
        { [Anchors]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(StepperPage);
