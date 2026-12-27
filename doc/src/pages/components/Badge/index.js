import com from '@xso/com';

import Examples from "./Examples";
import Headings from "./Headings";
import Buttons from "./Buttons";
import Positioned from "./Positioned";
import Variants from "./Variants";
import Css from "./Css";

function BadgePage() {
    this.view(() => [
        { h1: { _: 'Badges' } },
        { p: { _: 'Use Badge for small status indicators, counts, and labels. Set theme for contextual color and mode for subtle or outline styles.' } },
        { [Examples]: {} },
        { [Headings]: {} },
        { [Buttons]: {} },
        { [Positioned]: {} },
        { [Variants]: {} },
        { [Css]: {} },
    ]);
}

export default com(BadgePage);
