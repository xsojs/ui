import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function Submenus() {
    this.view(() => [
        { h3: { _: 'Submenus' } },
        { p: { _: 'Wrap a trigger item and nested Menu inside Menu.Submenu. Submenus support hover, click, keyboard navigation, and stacked behavior on narrow screens.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'secondary',
                    toggle: 'menu',
                    ariaExpanded: false,
                    _: 'Submenus',
                } },
                { [Menu]: { _: [
                    { [Menu.Submenu]: { _: [
                        { [Menu.Button]: { _: 'File' } },
                        { [Menu]: { _: anchorItems(['New', 'Open', 'Save']) } },
                    ] } },
                    { [Menu.Submenu]: { _: [
                        { [Menu.Button]: { _: 'Edit' } },
                        { [Menu]: { _: anchorItems(['Cut', 'Copy', 'Paste']) } },
                    ] } },
                    { [Menu.Submenu]: { _: [
                        { [Menu.Button]: { _: 'View' } },
                        { [Menu]: { _: anchorItems(['Zoom In', 'Zoom Out']) } },
                    ] } },
                    { [Menu.Divider]: {} },
                    { [Menu.Item]: { href: '#', _: 'Preferences' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function SubmenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            ariaExpanded: false,
                            _: 'Submenus',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Submenu]: { _: [
                                { [Menu.Button]: { _: 'File' } },
                                { [Menu]: { _: [
                                    { [Menu.Item]: { href: '#', _: 'New' } },
                                    { [Menu.Item]: { href: '#', _: 'Open' } },
                                    { [Menu.Item]: { href: '#', _: 'Save' } },
                                ] } },
                            ] } },
                            { [Menu.Item]: { href: '#', _: 'Preferences' } },
                        ] } },
                    ]);
                }

                export default com(SubmenuExample);
            `
        } },
        { h4: { _: 'Nested' } },
        { p: { _: 'Submenus can be nested multiple levels deep. Bootstrap flips nested menus to fit the viewport.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'secondary',
                    toggle: 'menu',
                    ariaExpanded: false,
                    _: 'Multi-level menu',
                } },
                { [Menu]: { _: [
                    { [Menu.Item]: { href: '#', _: 'Level 1 action' } },
                    { [Menu.Submenu]: { _: [
                        { [Menu.Button]: { _: 'Level 1 submenu' } },
                        { [Menu]: { _: [
                            { [Menu.Item]: { href: '#', _: 'Level 2 action' } },
                            { [Menu.Submenu]: { _: [
                                { [Menu.Button]: { _: 'Level 2 submenu' } },
                                { [Menu]: { _: anchorItems(['Level 3 action A', 'Level 3 action B']) } },
                            ] } },
                            { [Menu.Item]: { href: '#', _: 'Another level 2' } },
                        ] } },
                    ] } },
                    { [Menu.Item]: { href: '#', _: 'Another level 1' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function NestedMenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            ariaExpanded: false,
                            _: 'Multi-level menu',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Submenu]: { _: [
                                { [Menu.Button]: { _: 'Level 1 submenu' } },
                                { [Menu]: { _: [
                                    { [Menu.Submenu]: { _: [
                                        { [Menu.Button]: { _: 'Level 2 submenu' } },
                                        { [Menu]: { _: [
                                            { [Menu.Item]: { href: '#', _: 'Level 3 action A' } },
                                            { [Menu.Item]: { href: '#', _: 'Level 3 action B' } },
                                        ] } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NestedMenuExample);
            `
        } },
    ]);
}

export default com(Submenus);
