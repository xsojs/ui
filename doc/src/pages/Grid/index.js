import com from '@xso/com';

import Example from './Example';
import HowItWorks from './HowItWorks';
import GridOptions from './GridOptions';
import AutoLayoutColumns from './AutoLayoutColumns';
import ResponsiveClasses from './ResponsiveClasses';
import Nesting from './Nesting';
import Css from './Css';

function GridPage() {
    this.view(() => [
        { h1: { _: 'Grid system' } },
        { p: { _: 'Use Container, Row, and Col to build responsive layouts with Bootstrap’s twelve-column flexbox grid. Column sizes, gutters, offsets, and ordering are controlled through component props.' } },
        { [Example]: {} },
        { [HowItWorks]: {} },
        { [GridOptions]: {} },
        { [AutoLayoutColumns]: {} },
        { [ResponsiveClasses]: {} },
        { [Nesting]: {} },
        { [Css]: {} },
    ]);
}

export default com(GridPage);
