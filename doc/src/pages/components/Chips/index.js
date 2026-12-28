import com from '@xso/com';

import Examples from "./Examples";
import Interactive from "./Interactive";
import Themed from "./Themed";
import Active from "./Active";
import Disabled from "./Disabled";
import Customize from "./Customize";
import MultipleValue from "./MultipleValue";
import Css from "./Css";
import {userIconPath} from "./helpers";

function ChipsPage() {
    this.view(() => [
        { svg: {
            class: 'd-none',
            'aria-hidden': 'true',
            _: [
                { symbol: {
                    id: 'person',
                    viewBox: '0 0 16 16',
                    _: { path: { d: userIconPath } },
                } },
            ],
        } },
        { h1: { _: 'Chips' } },
        { p: { _: 'Use Chips for compact labels, tags, people, and values with optional icons, avatars, dismiss buttons, themes, and active or disabled states.' } },
        { [Examples]: {} },
        { [Interactive]: {} },
        { [Themed]: {} },
        { [Active]: {} },
        { [Disabled]: {} },
        { [Customize]: {} },
        { [MultipleValue]: {} },
        { [Css]: {} },
    ]);
}

export default com(ChipsPage);
