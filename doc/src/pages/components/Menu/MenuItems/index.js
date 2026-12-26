import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems, buttonItems, checkIcon} from "../helpers.js";

const staticMenu = { show: true, static: true };

function menuIcon(path, className = 'menu-item-icon fg-3', extra = {}) {
    return { svg: {
        class: className,
        width: 16,
        height: 16,
        fill: 'currentColor',
        viewBox: '0 0 16 16',
        'aria-hidden': 'true',
        _: { path: { d: path, ...extra } },
    } };
}

const copyPath = 'M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z';
const cutPath = 'M3.5 3.5c-.614-.884-.074-1.962.858-2.5L8 7.226 11.642 1c.932.538 1.472 1.616.858 2.5L8.81 8.61l1.556 2.661a2.5 2.5 0 1 1-.794.637L8 9.73l-1.572 2.177a2.5 2.5 0 1 1-.794-.637L7.19 8.61zm2.5 10a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0m7 0a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0';
const deletePath = 'M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5';

function MenuItems() {
    this.view(() => [
        { h3: { _: 'Menu items' } },
        { p: { _: 'Use Menu.Item for anchor items and Menu.Button for button items. Both render .menu-item elements and support active, disabled, selected, and theme props.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: buttonItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function MenuItemsExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Button]: { _: 'Action' } },
                            { [Menu.Button]: { _: 'Another action' } },
                            { [Menu.Button]: { _: 'Something else here' } },
                        ] } },
                    ]);
                }

                export default com(MenuItemsExample);
            `
        } },
        { p: { _: 'Use Menu.Text for non-interactive menu text.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    { [Menu.Text]: { _: 'Menu item text' } },
                    ...anchorItems(),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function MenuTextExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Text]: { _: 'Menu item text' } },
                            { [Menu.Item]: { href: '#', _: 'Action' } },
                            { [Menu.Item]: { href: '#', _: 'Another action' } },
                            { [Menu.Item]: { href: '#', _: 'Something else here' } },
                        ] } },
                    ]);
                }

                export default com(MenuTextExample);
            `
        } },
        { h4: { _: 'Active' } },
        { p: { _: 'Set active to true to style an item as the current selection. Set ariaCurrent to true or page for assistive technologies.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    { [Menu.Item]: { href: '#', _: 'Regular link' } },
                    { [Menu.Item]: { href: '#', active: true, ariaCurrent: true, _: 'Active link' } },
                    { [Menu.Item]: { href: '#', _: 'Another link' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function ActiveMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Item]: { href: '#', _: 'Regular link' } },
                            { [Menu.Item]: { href: '#', active: true, ariaCurrent: true, _: 'Active link' } },
                            { [Menu.Item]: { href: '#', _: 'Another link' } },
                        ] } },
                    ]);
                }

                export default com(ActiveMenuExample);
            `
        } },
        { h4: { _: 'Disabled' } },
        { p: { _: 'Set disabled to true to style an item as disabled and add aria-disabled for links or the disabled attribute for buttons.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    { [Menu.Item]: { href: '#', _: 'Regular link' } },
                    { [Menu.Item]: { disabled: true, _: 'Disabled link' } },
                    { [Menu.Item]: { href: '#', _: 'Another link' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function DisabledMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Item]: { href: '#', _: 'Regular link' } },
                            { [Menu.Item]: { disabled: true, _: 'Disabled link' } },
                            { [Menu.Item]: { href: '#', _: 'Another link' } },
                        ] } },
                    ]);
                }

                export default com(DisabledMenuExample);
            `
        } },
        { h4: { _: 'Variants' } },
        { p: { _: 'Set theme on Menu.Item or Menu.Button to apply a Bootstrap theme color. Combine it with active for an active themed item.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'hstack gap-3', _: [
                    { [Menu]: { ...staticMenu, _: [
                        { [Menu.Item]: { href: '#', theme: 'primary', _: 'Primary link' } },
                        { [Menu.Item]: { href: '#', theme: 'secondary', _: 'Secondary link' } },
                        { [Menu.Item]: { href: '#', theme: 'success', _: 'Success link' } },
                        { [Menu.Item]: { href: '#', theme: 'danger', _: 'Danger link' } },
                    ] } },
                    { [Menu]: { ...staticMenu, _: [
                        { [Menu.Item]: { href: '#', active: true, theme: 'primary', _: 'Primary link' } },
                        { [Menu.Item]: { href: '#', active: true, theme: 'secondary', _: 'Secondary link' } },
                        { [Menu.Item]: { href: '#', active: true, theme: 'success', _: 'Success link' } },
                        { [Menu.Item]: { href: '#', active: true, theme: 'danger', _: 'Danger link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function VariantMenuExample() {
                    this.view(() => [
                        { div: { class: 'hstack gap-3', _: [
                            { [Menu]: { show: true, static: true, _: [
                                { [Menu.Item]: { href: '#', theme: 'primary', _: 'Primary link' } },
                                { [Menu.Item]: { href: '#', theme: 'secondary', _: 'Secondary link' } },
                                { [Menu.Item]: { href: '#', theme: 'success', _: 'Success link' } },
                                { [Menu.Item]: { href: '#', theme: 'danger', _: 'Danger link' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(VariantMenuExample);
            `
        } },
        { h4: { _: 'Icons' } },
        { p: { _: 'Add .menu-item-icon directly to an svg inside a menu item to create an icon slot.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    { [Menu.Button]: { _: [menuIcon(copyPath, 'menu-item-icon fg-3', { 'fill-rule': 'evenodd' }), 'Copy'] } },
                    { [Menu.Button]: { _: [menuIcon(cutPath), 'Cut'] } },
                    { [Menu.Divider]: {} },
                    { [Menu.Button]: { theme: 'danger', _: [menuIcon(deletePath, 'menu-item-icon'), 'Delete'] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function IconMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Button]: { _: [
                                { svg: {
                                    class: 'menu-item-icon fg-3',
                                    width: 16,
                                    height: 16,
                                    fill: 'currentColor',
                                    viewBox: '0 0 16 16',
                                    _: { path: { d: '...' } },
                                } },
                                'Copy',
                            ] } },
                            { [Menu.Divider]: {} },
                            { [Menu.Button]: { theme: 'danger', _: 'Delete' } },
                        ] } },
                    ]);
                }

                export default com(IconMenuExample);
            `
        } },
        { h4: { _: 'Descriptions' } },
        { p: { _: 'Use .menu-item-content and .menu-item-description to render a label with secondary description text.' } },
        { [ExampleBlock]: {
            example: [
                { [Menu]: { ...staticMenu, _: [
                    { [Menu.Button]: { _: { span: { class: 'menu-item-content', _: [
                        'Publish now',
                        { small: { class: 'menu-item-description', _: 'Make this page visible immediately' } },
                    ] } } } },
                    { [Menu.Button]: { _: { span: { class: 'menu-item-content', _: [
                        'Schedule',
                        { small: { class: 'menu-item-description', _: 'Set a future publish date' } },
                    ] } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu} from "@xso/ui";

                function DescriptionMenuExample() {
                    this.view(() => [
                        { [Menu]: { show: true, static: true, _: [
                            { [Menu.Button]: { _: { span: { class: 'menu-item-content', _: [
                                'Publish now',
                                { small: { class: 'menu-item-description', _: 'Make this page visible immediately' } },
                            ] } } } },
                        ] } },
                    ]);
                }

                export default com(DescriptionMenuExample);
            `
        } },
        { h4: { _: 'Selected' } },
        { p: { _: 'Set selected to true on a Menu.Item or Menu.Button to indicate the current selection. Add an svg with .menu-item-check to display a checkmark.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        ariaExpanded: false,
                        _: 'Select status',
                    } },
                    { [Menu]: { _: [
                        { [Menu.Button]: { selected: true, _: [
                            { div: { class: 'menu-item-content', _: [
                                'Selected menu item',
                                { small: { class: 'menu-item-description', _: 'Currently visible to users' } },
                            ] } },
                            checkIcon(),
                        ] } },
                        { [Menu.Button]: { _: [
                            { div: { class: 'menu-item-content', _: [
                                'Default menu item',
                                { small: { class: 'menu-item-description', _: 'Not yet published' } },
                            ] } },
                            checkIcon(),
                        ] } },
                    ] } },
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        ariaExpanded: false,
                        _: 'Select status',
                    } },
                    { [Menu]: { _: [
                        { [Menu.Button]: { _: ['Default menu item', checkIcon()] } },
                        { [Menu.Button]: { selected: true, _: ['Selected menu item', checkIcon()] } },
                        { [Menu.Button]: { _: ['Default menu item', checkIcon()] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function SelectedMenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            ariaExpanded: false,
                            _: 'Select status',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Button]: { selected: true, _: [
                                { div: { class: 'menu-item-content', _: 'Selected menu item' } },
                                { svg: { class: 'menu-item-check', _: { path: { d: 'm2 7 4 5 8-8' } } } },
                            ] } },
                            { [Menu.Button]: { _: 'Default menu item' } },
                        ] } },
                    ]);
                }

                export default com(SelectedMenuExample);
            `
        } },
    ]);
}

export default com(MenuItems);
