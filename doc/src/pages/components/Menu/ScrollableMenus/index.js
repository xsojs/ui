import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Menu} from "@xso/ui";

function items() {
    return Array.from({ length: 8 }, (_, index) => ({
        [Menu.Button]: { _: `Item ${index + 1}` },
    }));
}

function ScrollableMenus() {
    this.view(() => [
        { h3: { _: 'Scrollable menus' } },
        { p: { _: 'Menus wrap long labels and scroll when space is limited. Set --bs-menu-max-height and --bs-menu-overflow-y on style to constrain the height, or set scrollable to true on Menu to render .menu-scrollable.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: {
                    show: true,
                    static: true,
                    style: {
                        '--bs-menu-max-height': '145px',
                        '--bs-menu-overflow-y': 'auto',
                    },
                    _: items(),
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function ScrollableMenuExample() {
                    this.view(() => [
                        { [Menu]: {
                            show: true,
                            static: true,
                            style: {
                                '--bs-menu-max-height': '145px',
                                '--bs-menu-overflow-y': 'auto',
                            },
                            _: [
                                { [Menu.Button]: { _: 'Item 1' } },
                                { [Menu.Button]: { _: 'Item 2' } },
                                { [Menu.Button]: { _: 'Item 3' } },
                                { [Menu.Button]: { _: 'Item 4' } },
                            ],
                        } },
                    ]);
                }

                export default com(ScrollableMenuExample);
            `
        } },
    ]);
}

export default com(ScrollableMenus);
