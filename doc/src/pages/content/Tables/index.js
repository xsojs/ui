import com from '@xso/com';

import Overview from "./Overview";
import Variants from "./Variants";
import AccentedTables from "./AccentedTables";
import TableBorders from "./TableBorders";
import CardLikeTables from "./CardLikeTables";
import SmallTables from "./SmallTables";
import GroupDividers from "./GroupDividers";
import VerticalAlignment from "./VerticalAlignment";
import Nesting from "./Nesting";
import Footer from "./Footer";
import Caption from "./Caption";
import StackedTables from "./StackedTables";
import ResponsiveTables from "./ResponsiveTables";
import Css from "./Css";

function TablesPage() {
    this.view(() => [
        { h1: { _: 'Tables' } },
        { p: { _: 'Use the Table component to render opt-in Bootstrap table styles. Set props for variants, stripes, hover, active states, borders, sizing, alignment, captions, stacking, and responsive wrappers.' } },
        { [Overview]: {} },
        { [Variants]: {} },
        { [AccentedTables]: {} },
        { [TableBorders]: {} },
        { [CardLikeTables]: {} },
        { [SmallTables]: {} },
        { [GroupDividers]: {} },
        { [VerticalAlignment]: {} },
        { [Nesting]: {} },
        { [Footer]: {} },
        { [Caption]: {} },
        { [StackedTables]: {} },
        { [ResponsiveTables]: {} },
        { [Css]: {} },
    ]);
}

export default com(TablesPage);
