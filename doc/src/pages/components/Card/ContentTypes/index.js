import com from '@xso/com';

import Body from "./Body";
import TitlesLinks from "./TitlesLinks";
import ContentImages from "./ContentImages";
import ListGroups from "./ListGroups";
import KitchenSink from "./KitchenSink";
import HeaderFooter from "./HeaderFooter";

function ContentTypes() {
    this.view(() => [
        { h3: { _: 'Content types' } },
        { [Body]: {} },
        { [TitlesLinks]: {} },
        { [ContentImages]: {} },
        { [ListGroups]: {} },
        { [KitchenSink]: {} },
        { [HeaderFooter]: {} },
    ]);
}

export default com(ContentTypes);
