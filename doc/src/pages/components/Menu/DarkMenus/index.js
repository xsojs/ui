import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function DarkMenus() {
    this.view(() => [
        { h3: { _: 'Dark menus' } },
        { p: { _: 'Set data-bs-theme to dark on the toggle’s wrapper or on Menu with the dark prop to render dark menu styles.' } },
        { [ExampleBlock]: {
            example: [
                { div: { 'data-bs-theme': 'dark', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        ariaExpanded: false,
                        _: 'Menu button',
                    } },
                    { [Menu]: { _: [
                        { [Menu.Item]: { href: '#', active: true, _: 'Action' } },
                        ...anchorItems(['Another action', 'Something else here']),
                        { [Menu.Divider]: {} },
                        { [Menu.Item]: { href: '#', _: 'Separated link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function DarkMenuExample() {
                    this.view(() => [
                        { div: { 'data-bs-theme': 'dark', _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                toggle: 'menu',
                                ariaExpanded: false,
                                _: 'Menu button',
                            } },
                            { [Menu]: { _: [
                                { [Menu.Item]: { href: '#', active: true, _: 'Action' } },
                                { [Menu.Item]: { href: '#', _: 'Another action' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(DarkMenuExample);
            `
        } },
        { p: { _: 'Use a dark menu in a navbar by adding data-bs-theme="dark" to the nav element.' } },
        { [ExampleBlock]: {
            example: [
                { nav: {
                    class: 'navbar',
                    'data-bs-theme': 'dark',
                    _: { div: {
                        class: 'container-fluid',
                        _: [
                            { a: { class: 'navbar-brand', href: '#', _: 'Navbar' } },
                            { ul: { class: 'navbar-nav', _: [
                                { li: { class: 'nav-item', 'data-bs-theme': 'dark', _: [
                                    { [Button]: {
                                        mode: 'solid',
                                        theme: 'secondary',
                                        toggle: 'menu',
                                        ariaExpanded: false,
                                        _: 'Menu',
                                    } },
                                    { [Menu]: {
                                        _: anchorItems(['Action', 'Another action', 'Something else here']),
                                    } },
                                ] } },
                            ] } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function NavbarMenuExample() {
                    this.view(() => [
                        { nav: {
                            class: 'navbar',
                            'data-bs-theme': 'dark',
                            _: { div: {
                                class: 'container-fluid',
                                _: [
                                    { a: { class: 'navbar-brand', href: '#', _: 'Navbar' } },
                                    { ul: { class: 'navbar-nav', _: [
                                        { li: { class: 'nav-item', _: [
                                            { [Button]: {
                                                mode: 'solid',
                                                theme: 'secondary',
                                                toggle: 'menu',
                                                ariaExpanded: false,
                                                _: 'Menu',
                                            } },
                                            { [Menu]: { _: [
                                                { [Menu.Item]: { href: '#', _: 'Action' } },
                                            ] } },
                                        ] } },
                                    ] } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(NavbarMenuExample);
            `
        } },
    ]);
}

export default com(DarkMenus);
