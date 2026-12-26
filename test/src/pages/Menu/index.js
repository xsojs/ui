import com from '@xso/com';

import Overview from "./Overview";
import Examples from "./Examples";
import DarkMenus from "./DarkMenus";
import TranslucentMenus from "./TranslucentMenus";
import Placement from "./Placement";
import MenuItems from "./MenuItems";
import MenuContent from "./MenuContent";
import ScrollableMenus from "./ScrollableMenus";
import Submenus from "./Submenus";
import MenuOptions from "./MenuOptions";
import Accessibility from "./Accessibility";
import Css from "./Css";
import Usage from "./Usage";

function MenuPage() {
    this.view(() => [
        { svg: {
            class: 'd-none',
            'aria-hidden': 'true',
            _: [
                { symbol: {
                    id: 'chevron-expand',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        'fill-rule': 'evenodd',
                        d: 'M3.646 9.146a.5.5 0 0 1 .708 0L8 12.793l3.646-3.647a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 0-.708zm0-2.292a.5.5 0 0 0 .708 0L8 3.207l3.646 3.647a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 0 0 0 .708z',
                    } },
                } },
            ],
        } },
        { h1: { _: 'Menu' } },
        { p: { _: 'Use Button with toggle: "menu" and the Menu component to create toggleable contextual menus for actions, links, forms, and custom content.' } },
        { [Overview]: {} },
        { [Examples]: {} },
        { [DarkMenus]: {} },
        { [TranslucentMenus]: {} },
        { [Placement]: {} },
        { [MenuItems]: {} },
        { [MenuContent]: {} },
        { [ScrollableMenus]: {} },
        { [Submenus]: {} },
        { [MenuOptions]: {} },
        { [Accessibility]: {} },
        { [Css]: {} },
        { [Usage]: {} },
    ]);
}

export default com(MenuPage);
