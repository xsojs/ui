import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function Overview() {
    this.view(() => [
        { h3: { _: 'Overview' } },
        { p: { _: 'Set toggle to menu on Button and set ariaExpanded to false to control a Menu. Menu is a div with the .menu class and is shown or hidden by the Bootstrap menu plugin.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    toggle: 'menu',
                    ariaExpanded: false,
                    _: 'Toggle menu',
                } },
                { [Menu]: {
                    _: anchorItems(['Menu item 1', 'Menu item 2', 'Menu item 3']),
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function MenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'menu',
                            ariaExpanded: false,
                            _: 'Toggle menu',
                        } },
                        { [Menu]: {
                            _: [
                                { [Menu.Item]: { href: '#', _: 'Menu item 1' } },
                                { [Menu.Item]: { href: '#', _: 'Menu item 2' } },
                                { [Menu.Item]: { href: '#', _: 'Menu item 3' } },
                            ],
                        } },
                    ]);
                }

                export default com(MenuExample);
            `
        } },
        { p: { _: 'Menus open on click, not hover. Positioning is handled by Floating UI, which is included in the Bootstrap bundle.' } },
    ]);
}

export default com(Overview);
