import com from '@xso/com';

import DefaultAlert from "./DefaultAlert";
import Variants from "./Variants";
import LiveExample from "./LiveExample";
import LinkColor from "./LinkColor";
import Icons from "./Icons";
import Dismiss from "./Dismiss";
import AdditionalContent from "./AdditionalContent";
import Css from "./Css";
import Usage from "./Usage";

function AlertPage() {
    this.view(() => [
        { h1: { _: 'Alert' } },
        { p: { _: 'Use Alert to show contextual feedback messages. Set theme for color, dismissible for a close button, and use Alert.Heading and Alert.Link for additional content.' } },
        { [DefaultAlert]: {} },
        { [Variants]: {} },
        { [LiveExample]: {} },
        { [LinkColor]: {} },
        { [Icons]: {} },
        { [Dismiss]: {} },
        { [AdditionalContent]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(AlertPage);
