import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import WithoutJavaScript from "./WithoutJavaScript";
import BodyScrolling from "./BodyScrolling";
import StaticBackdrop from "./StaticBackdrop";
import Instant from "./Instant";
import Dark from "./Dark";
import Translucent from "./Translucent";
import Sheet from "./Sheet";
import Responsive from "./Responsive";
import Placement from "./Placement";
import Footer from "./Footer";
import Overlays from "./Overlays";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function DrawerPage() {
    this.view(() => [
        { h1: { _: 'Drawer' } },
        { p: { _: 'Use Drawer to build hidden sidebars that open from any viewport edge on the native dialog element with placement, responsive behavior, body scrolling control, and Bootstrap JavaScript behavior.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [WithoutJavaScript]: {} },
        { [BodyScrolling]: {} },
        { [StaticBackdrop]: {} },
        { [Instant]: {} },
        { [Dark]: {} },
        { [Translucent]: {} },
        { [Sheet]: {} },
        { [Responsive]: {} },
        { [Placement]: {} },
        { [Footer]: {} },
        { [Overlays]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(DrawerPage);
