import com from '@xso/com';

import HowItWorks from "./HowItWorks";
import Example from "./Example";
import Icons from "./Icons";
import Active from "./Active";
import Disabled from "./Disabled";
import Variants from "./Variants";
import Sizing from "./Sizing";
import Alignment from "./Alignment";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function PaginationPage() {
    this.view(() => [
        { svg: {
            class: 'd-none',
            'aria-hidden': 'true',
            _: [
                { symbol: {
                    id: 'chevron-left',
                    viewBox: '0 0 16 16',
                    _: { path: { d: 'M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0' } },
                } },
                { symbol: {
                    id: 'chevron-right',
                    viewBox: '0 0 16 16',
                    _: { path: { d: 'M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708' } },
                } },
            ],
        } },
        { h1: { _: 'Pagination' } },
        { p: { _: 'Use Pagination to indicate a series of related content across multiple pages with accessible navigation, active and disabled states, icons, theme variants, sizes, and alignment utilities.' } },
        { [HowItWorks]: {} },
        { [Example]: {} },
        { [Icons]: {} },
        { [Active]: {} },
        { [Disabled]: {} },
        { [Variants]: {} },
        { [Sizing]: {} },
        { [Alignment]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(PaginationPage);
