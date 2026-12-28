import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import WithoutJavaScript from "./WithoutJavaScript";
import Dark from "./Dark";
import StaticBackdrop from "./StaticBackdrop";
import Animations from "./Animations";
import Scrollable from "./Scrollable";
import Swapping from "./Swapping";
import NonModal from "./NonModal";
import Sizes from "./Sizes";
import Fullscreen from "./Fullscreen";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function DialogPage() {
    this.view(() => [
        { h1: { _: 'Dialog' } },
        { p: { _: 'Use Dialog to build accessible modal and non-modal dialogs on the native dialog element with header, title, body, footer, sizing, animations, and Bootstrap JavaScript behavior.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [WithoutJavaScript]: {} },
        { [Dark]: {} },
        { [StaticBackdrop]: {} },
        { [Animations]: {} },
        { [Scrollable]: {} },
        { [Swapping]: {} },
        { [NonModal]: {} },
        { [Sizes]: {} },
        { [Fullscreen]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(DialogPage);
