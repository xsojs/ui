import com from '@xso/com';

import HorizontalGutters from "./HorizontalGutters";
import VerticalGutters from "./VerticalGutters";
import HorizontalVerticalGutters from "./HorizontalVerticalGutters";
import RowColumnsGutters from "./RowColumnsGutters";
import NoGutters from "./NoGutters";
import Info from "./Info";

function GuttersPage() {
    this.view(() => [
        { h1: { _: 'Gutters' } },
        { p: { _: 'Use Row gutter props to control the gaps between columns. Set gutters for both directions, guttersX for horizontal gaps, guttersY for vertical gaps, or noGutters to remove them.' } },
        { h3: { _: 'How they work' } },
        { ul: { _: [
            { li: { _: 'Rows use native CSS gap, and column widths and offsets account for the horizontal gap.' } },
            { li: { _: 'Columns do not add gutter padding, and rows do not use negative margins.' } },
            { li: { _: 'Gutter props accept a size such as 2 or 5, or a responsive object such as { default: 2, lg: 3 }.' } },
        ] } },
        { [HorizontalGutters]: {} },
        { [VerticalGutters]: {} },
        { [HorizontalVerticalGutters]: {} },
        { [RowColumnsGutters]: {} },
        { [NoGutters]: {} },
        { [Info]: {} },
    ]);
}

export default com(GuttersPage);
