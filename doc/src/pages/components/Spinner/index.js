import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import BorderSpinner from "./BorderSpinner";
import GrowingSpinner from "./GrowingSpinner";
import Variants from "./Variants";
import Sizing from "./Sizing";
import CustomSpinner from "./CustomSpinner";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function SpinnerPage() {
    this.view(() => [
        { h1: { _: 'Spinners' } },
        { p: { _: 'Use Spinner to indicate loading states in components and pages. Spinners are built with HTML, CSS, and currentColor with no JavaScript required.' } },
        { [HowItWorks]: {} },
        { [BorderSpinner]: {} },
        { [GrowingSpinner]: {} },
        { [Variants]: {} },
        { [Sizing]: {} },
        { [CustomSpinner]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(SpinnerPage);
