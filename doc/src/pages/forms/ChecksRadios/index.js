import com from '@xso/com';

import Checkboxes from "./Checkboxes";
import Radios from "./Radios";
import Switches from "./Switches";

function ChecksRadiosPage() {
    this.view(() => [
        { h1: { _: 'Checks & radios' } },
        { p: { _: 'Use Checkbox, Radio, and Switch with Field and Label to build custom form choices.' } },
        { [Checkboxes]: {} },
        { [Radios]: {} },
        { [Switches]: {} },
    ]);
}

export default com(ChecksRadiosPage);
