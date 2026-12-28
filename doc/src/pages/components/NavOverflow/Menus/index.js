import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Menu, Nav} from "@xso/ui";
import {navItem, navButton} from "../helpers";

function productsMenu() {
    return { [Menu]: { _: [
        { [Menu.Item]: { href: '#', _: 'Laptops' } },
        { [Menu.Submenu]: { _: [
            { [Menu.Button]: { _: 'Phones' } },
            { [Menu]: { _: [
                { [Menu.Item]: { href: '#', _: 'iPhone' } },
                { [Menu.Item]: { href: '#', _: 'Android' } },
            ] } },
        ] } },
        { [Menu.Item]: { href: '#', _: 'Tablets' } },
    ] } };
}

function companyMenu() {
    return { [Menu]: { _: [
        { [Menu.Item]: { href: '#', _: 'About' } },
        { [Menu.Item]: { href: '#', _: 'Careers' } },
        { [Menu.Item]: { href: '#', _: 'Press' } },
    ] } };
}

function menuItem(label, menu) {
    return navItem([
        navButton(label, { menuToggle: true, ariaExpanded: false }),
        menu,
    ]);
}

function Menus() {
    const links = [
        navItem({ [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } }),
        navItem({ [Nav.Link]: { href: '#', _: 'Dashboard' } }),
        navItem({ [Nav.Link]: { href: '#', _: 'Services' } }),
        navItem({ [Nav.Link]: { href: '#', _: 'Analytics' } }),
        menuItem('Products', productsMenu()),
        menuItem('Company', companyMenu()),
        navItem({ [Nav.Link]: { href: '#', _: 'Reports' } }),
        navItem({ [Nav.Link]: { href: '#', _: 'Help' } }),
    ];
    this.view(() => [
        { h3: { _: 'With menus' } },
        { p: { _: 'A nav item that hosts a Menu becomes a submenu of the overflow menu. Nav.Overflow moves the original Menu instead of cloning it so nested submenus, ids, and live state stay intact.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '360px' }, _: [
                    { [Nav]: { pills: true, _: links } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Menu, Nav} from "@xso/ui";

                function NavOverflowMenusExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: [
                                    { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Products' } },
                                    { [Menu]: { _: [
                                        { [Menu.Item]: { href: '#', _: 'Laptops' } },
                                        { [Menu.Submenu]: { _: [
                                            { [Menu.Button]: { _: 'Phones' } },
                                            { [Menu]: { _: [
                                                { [Menu.Item]: { href: '#', _: 'iPhone' } },
                                                { [Menu.Item]: { href: '#', _: 'Android' } },
                                            ] } },
                                        ] } },
                                        { [Menu.Item]: { href: '#', _: 'Tablets' } },
                                    ] } },
                                ] } },
                                { [Nav.Item]: { _: [
                                    { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Company' } },
                                    { [Menu]: { _: [
                                        { [Menu.Item]: { href: '#', _: 'About' } },
                                        { [Menu.Item]: { href: '#', _: 'Careers' } },
                                        { [Menu.Item]: { href: '#', _: 'Press' } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowMenusExample);
            `
        } },
    ]);
}

export default com(Menus);
