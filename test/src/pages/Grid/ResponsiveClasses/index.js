import com from '@xso/com';

import AllBreakpoints from "./AllBreakpoints";
import StackedToHorizontal from "./StackedToHorizontal";
import MixAndMatch from "./MixAndMatch";
import RowColumns from "./RowColumns";

function ResponsiveClasses() {
    this.view(() => [
        { h3: { _: 'Responsive classes' } },
        { p: { _: 'Use responsive props on Col to change column widths at sm, md, lg, xl, and 2xl. Combine a base span with responsive props for layouts that change across breakpoints.' } },
        { [AllBreakpoints]: {} },
        { [StackedToHorizontal]: {} },
        { [MixAndMatch]: {} },
        { [RowColumns]: {} },
    ]);
}

export default com(ResponsiveClasses);
