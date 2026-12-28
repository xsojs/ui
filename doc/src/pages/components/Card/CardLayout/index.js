import com from '@xso/com';

import CardGroups from "./CardGroups";
import GridCards from "./GridCards";

function CardLayout() {
    this.view(() => [
        { h3: { _: 'Card layout' } },
        { [CardGroups]: {} },
        { [GridCards]: {} },
    ]);
}

export default com(CardLayout);
