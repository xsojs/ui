import com from '@xso/com';

import Alignment from "./Alignment";
import Reordering from "./Reordering";
import StandaloneColumnClasses from "./StandaloneColumnClasses";

function ColumnsPage() {
    this.view(() => [
        { h1: { _: 'Columns' } },
        { p: { _: 'Use Col props to align, reorder, offset, and size columns within a Row. Col accepts base widths, responsive breakpoint widths, offsets, ordering, and alignment props.' } },
        { h3: { _: 'How they work' } },
        { ul: { _: [
            { li: { _: 'Col components sit inside Row and use flexbox to grow, shrink, or change width.' } },
            { li: { _: 'Grid content follows the Container, Row, Col hierarchy.' } },
            { li: { _: 'Col props generate responsive classes for six breakpoints and twelve columns.' } },
        ] } },
        { [Alignment]: {} },
        { [Reordering]: {} },
        { [StandaloneColumnClasses]: {} },
    ]);
}

export default com(ColumnsPage);
