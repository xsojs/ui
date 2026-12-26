import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, ButtonGroup, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function Examples() {
    this.view(() => [
        { h3: { _: 'Examples' } },
        { p: { _: 'Use Button for menu toggles. When using an anchor as the toggle, set role to button and bind the same toggle props. Use ButtonGroup with menuToggleSplit for split menus.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    tag: 'a',
                    href: '#',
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
                            tag: 'a',
                            href: '#',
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
        { p: { _: 'Split menus place the menu toggle in a secondary button next to the primary action.' } },
        { [ExampleBlock]: {
            example: [
                { [ButtonGroup]: { _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Split',
                    } },
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        menuToggleSplit: true,
                        toggle: 'menu',
                        ariaExpanded: false,
                        _: [
                            { svg: {
                                class: 'bi',
                                width: 16,
                                height: 16,
                                'aria-hidden': 'true',
                                _: { use: { href: '#chevron-expand' } },
                            } },
                            { span: { class: 'visually-hidden', _: 'Toggle menu' } },
                        ],
                    } },
                    { [Menu]: { _: [
                        ...anchorItems(['Action', 'Another action', 'Something else here']),
                        { [Menu.Divider]: {} },
                        { [Menu.Item]: { href: '#', _: 'Separated link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, ButtonGroup, Menu} from "@xso/ui";

                function SplitMenuExample() {
                    this.view(() => [
                        { [ButtonGroup]: { _: [
                            { [Button]: { mode: 'solid', theme: 'secondary', _: 'Split' } },
                            { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                menuToggleSplit: true,
                                toggle: 'menu',
                                ariaExpanded: false,
                                _: 'Toggle menu',
                            } },
                            { [Menu]: { _: [
                                { [Menu.Item]: { href: '#', _: 'Action' } },
                                { [Menu.Item]: { href: '#', _: 'Another action' } },
                                { [Menu.Divider]: {} },
                                { [Menu.Item]: { href: '#', _: 'Separated link' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(SplitMenuExample);
            `
        } },
    ]);
}

export default com(Examples);
