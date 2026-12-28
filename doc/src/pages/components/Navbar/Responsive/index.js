import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav, navItems} from "../helpers";

function Responsive() {
    this.view(() => [
        { h3: { _: 'Responsive behaviors' } },
        { p: { _: 'Navbar uses Drawer for its responsive menu. Set expand to a breakpoint name such as "lg" to show navigation inline above that container width and as a toggled drawer below it. Omit expand to always show the drawer, or set expand to true to never collapse.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Responsive navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarResponsiveDrawer' } },
                        drawerNav({
                            id: 'navbarResponsiveDrawer',
                            body: { [Navbar.Nav]: { _: navItems(['Home', 'Features', 'Pricing', 'Disabled'], (label, index) => {
                                if (index === 0) {
                                    return { active: true };
                                }
                                if (index === 3) {
                                    return { disabled: true };
                                }
                                return {};
                            }) } },
                        }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarResponsiveExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Responsive navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarResponsiveDrawer' } },
                                { [Drawer]: {
                                    id: 'navbarResponsiveDrawer',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarResponsiveDrawerLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarResponsiveDrawerLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarResponsiveExample);
            `
        } },
    ]);
}

export default com(Responsive);
