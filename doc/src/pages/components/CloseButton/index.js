import com from '@xso/com';

import Example from "./Example";
import Disabled from "./Disabled";
import Dark from "./Dark";
import Usage from "./Usage";
import Css from "./Css";

function CloseButtonPage() {
    this.view(() => [
        { h1: { _: 'Close button' } },
        { p: { _: 'Use Button.Close to provide a generic close button for dismissing content such as alerts, dialogs, and other components.' } },
        { [Example]: {} },
        { [Disabled]: {} },
        { [Dark]: {} },
        { [Usage]: {} },
        { [Css]: {} },
    ]);
}

export default com(CloseButtonPage);
