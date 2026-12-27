import com from '@xso/com';

import Examples from "./Examples";
import Dividers from "./Dividers";
import ThemeVariants from "./ThemeVariants";
import StyleVariants from "./StyleVariants";
import ToggleButtons from "./ToggleButtons";
import Toolbar from "./Toolbar";
import Sizing from "./Sizing";
import Nesting from "./Nesting";
import VerticalVariation from "./VerticalVariation";

function ButtonGroupPage() {
    this.view(() => [
        { h1: { _: 'Button group' } },
        { p: { _: 'Use Button.Group to place a series of buttons together on a single line or stack them vertically. Combine it with Button and Menu components.' } },
        { [Examples]: {} },
        { [Dividers]: {} },
        { [ThemeVariants]: {} },
        { [StyleVariants]: {} },
        { [ToggleButtons]: {} },
        { [Toolbar]: {} },
        { [Sizing]: {} },
        { [Nesting]: {} },
        { [VerticalVariation]: {} },
    ]);
}

export default com(ButtonGroupPage);
