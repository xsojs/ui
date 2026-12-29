import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Basic from "./Basic";
import LiveExample from "./LiveExample";
import Translucent from "./Translucent";
import Stacking from "./Stacking";
import Dark from "./Dark";
import Variants from "./Variants";
import CustomContent from "./CustomContent";
import Instant from "./Instant";
import Placement from "./Placement";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function ToastPage() {
    this.view(() => [
        { h1: { _: 'Toasts' } },
        { p: { _: 'Use Toast to show lightweight, customizable push notifications for brief, supplemental updates. Toasts are opt-in and initialized automatically by the Toast component.' } },
        { [HowItWorks]: {} },
        { [Basic]: {} },
        { [LiveExample]: {} },
        { [Translucent]: {} },
        { [Stacking]: {} },
        { [Dark]: {} },
        { [Variants]: {} },
        { [CustomContent]: {} },
        { [Instant]: {} },
        { [Placement]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(ToastPage);
