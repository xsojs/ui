import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function TranslucentMenus() {
    this.view(() => [
        { h3: { _: 'Translucent menus' } },
        { p: { _: 'Set translucent to true on Menu to render .menu-translucent with a blurred, semi-transparent background.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'secondary',
                    toggle: 'menu',
                    ariaExpanded: false,
                    _: 'Menu button',
                } },
                { [Menu]: { translucent: true, _: [
                    { [Menu.Item]: { href: '#', active: true, _: 'Active menu item' } },
                    ...anchorItems(['Menu item', 'Menu item', 'Menu item', 'Menu item']),
                    { [Menu.Divider]: {} },
                    { [Menu.Item]: { href: '#', theme: 'danger', _: 'Danger menu item' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function TranslucentMenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            ariaExpanded: false,
                            _: 'Menu button',
                        } },
                        { [Menu]: { translucent: true, _: [
                            { [Menu.Item]: { href: '#', active: true, _: 'Active menu item' } },
                            { [Menu.Item]: { href: '#', _: 'Menu item' } },
                            { [Menu.Divider]: {} },
                            { [Menu.Item]: { href: '#', theme: 'danger', _: 'Danger menu item' } },
                        ] } },
                    ]);
                }

                export default com(TranslucentMenuExample);
            `
        } },
    ]);
}

export default com(TranslucentMenus);
