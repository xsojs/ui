import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav, navItems} from "../helpers";

function drawerBody(id) {
    return drawerNav({
        id,
        body: { [Navbar.Nav]: { _: navItems(['Home', 'Link', 'Disabled'], (label, index) => {
            if (index === 0) {
                return { active: true };
            }
            if (index === 2) {
                return { disabled: true };
            }
            return {};
        }) } },
    });
}

function Toggler() {
    this.view(() => [
        { h3: { _: 'Toggler' } },
        { p: { _: 'Navbar.Toggler renders a Button with the btn-icon and navbar-toggler classes, sets toggle to "drawer", and includes Navbar.TogglerIcon by default. It derives aria-controls from a target selector such as "#navbarDrawer".' } },
        { p: { _: 'Togglers are left-aligned by default, but follow a sibling brand to align to the far right. Reversing the markup reverses their placement.' } },
        { h4: { _: 'With brand' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarTogglerDemo02' } },
                        drawerBody('navbarTogglerDemo02'),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarTogglerBrandExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarTogglerDemo02' } },
                                { [Drawer]: {
                                    id: 'navbarTogglerDemo02',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarTogglerDemo02Label',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarTogglerDemo02Label', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarTogglerBrandExample);
            `
        } },
        { h4: { _: 'Toggler first' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Toggler]: { target: '#navbarTogglerDemo03' } },
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        drawerBody('navbarTogglerDemo03'),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarTogglerFirstExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Toggler]: { target: '#navbarTogglerDemo03' } },
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Drawer]: {
                                    id: 'navbarTogglerDemo03',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarTogglerDemo03Label',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarTogglerDemo03Label', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarTogglerFirstExample);
            `
        } },
        { p: { _: 'Without a visible brand, the toggler stays left-aligned. The brand can be placed inside the Drawer instead.' } },
    ]);
}

export default com(Toggler);
