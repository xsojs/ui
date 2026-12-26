import com from '@xso/com';

import VerticalAlignment from "./VerticalAlignment";
import HorizontalAlignment from "./HorizontalAlignment";
import ColumnWrapping from "./ColumnWrapping";
import ColumnBreaks from "./ColumnBreaks";

function Alignment() {
    this.view(() => [
        { h3: { _: 'Alignment' } },
        { p: { _: 'Align columns vertically with Row alignItems or Col alignSelf, and horizontally with Row justifyContent. All alignment props accept a value or a responsive object.' } },
        { [VerticalAlignment]: {} },
        { [HorizontalAlignment]: {} },
        { [ColumnWrapping]: {} },
        { [ColumnBreaks]: {} },
    ]);
}

export default com(Alignment);
