import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import ToggleClass from "./ToggleClass";
import RemoveExisting from "./RemoveExisting";
import TargetElement from "./TargetElement";
import MultipleElements from "./MultipleElements";
import ToggleAttribute from "./ToggleAttribute";
import RefusedAttributes from "./RefusedAttributes";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function TogglerPage() {
    this.view(() => [
        { h1: { _: 'Toggler' } },
        { p: { _: 'Use Toggler to toggle attributes or classes on click with data attributes and the Bootstrap Toggler plugin, avoiding small custom JavaScript snippets for interactive elements.' } },
        { [HowItWorks]: {} },
        { [ToggleClass]: {} },
        { [RemoveExisting]: {} },
        { [TargetElement]: {} },
        { [MultipleElements]: {} },
        { [ToggleAttribute]: {} },
        { [RefusedAttributes]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(TogglerPage);
