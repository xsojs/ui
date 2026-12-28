import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Menu, Nav} from "@xso/ui";
import {navLink, navItem} from "../helpers";

function menu() {
    return { [Menu]: { _: [
        { [Menu.Item]: { href: '#', _: 'Action' } },
        { [Menu.Item]: { href: '#', _: 'Another action' } },
        { [Menu.Item]: { href: '#', _: 'Something else here' } },
        { [Menu.Divider]: {} },
        { [Menu.Item]: { href: '#', _: 'Separated link' } },
    ] } };
}

function menuItem() {
    return navItem([
        navLink('Menu', { role: 'button', menuToggle: true, ariaExpanded: false }),
        menu(),
    ]);
}

function Menus() {
    this.view(() => [
        { h3: { _: 'Using menus' } },
        { p: { _: 'Add a Menu to a nav item by setting menuToggle to true on its Nav.Link or Nav.Button. The trigger receives data-bs-toggle="menu" and defaults aria-expanded to false, while Bootstrap keeps the state in sync.' } },
        { h4: { _: 'Tabs with menus' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, _: [
                    navItem(navLink('Active', { active: true })),
                    menuItem(),
                    navItem(navLink('Link')),
                    navItem(navLink('Disabled', { disabled: true })),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu, Nav} from "@xso/ui";

                function NavTabsWithMenuExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: [
                                { [Nav.Link]: { href: '#', role: 'button', menuToggle: true, ariaExpanded: false, _: 'Menu' } },
                                { [Menu]: { _: [
                                    { [Menu.Item]: { href: '#', _: 'Action' } },
                                    { [Menu.Item]: { href: '#', _: 'Another action' } },
                                    { [Menu.Item]: { href: '#', _: 'Something else here' } },
                                    { [Menu.Divider]: {} },
                                    { [Menu.Item]: { href: '#', _: 'Separated link' } },
                                ] } },
                            ] } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavTabsWithMenuExample);
            `
        } },
        { h4: { _: 'Pills with menus' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, _: [
                    navItem(navLink('Active', { active: true })),
                    menuItem(),
                    navItem(navLink('Link')),
                    navItem(navLink('Disabled', { disabled: true })),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu, Nav} from "@xso/ui";

                function NavPillsWithMenuExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: [
                                { [Nav.Link]: { href: '#', role: 'button', menuToggle: true, ariaExpanded: false, _: 'Menu' } },
                                { [Menu]: { _: [
                                    { [Menu.Item]: { href: '#', _: 'Action' } },
                                    { [Menu.Item]: { href: '#', _: 'Another action' } },
                                    { [Menu.Item]: { href: '#', _: 'Something else here' } },
                                    { [Menu.Divider]: {} },
                                    { [Menu.Item]: { href: '#', _: 'Separated link' } },
                                ] } },
                            ] } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavPillsWithMenuExample);
            `
        } },
        { p: { _: 'Use Nav.Button instead of Nav.Link when the menu trigger should be a button element.' } },
    ]);
}

export default com(Menus);
