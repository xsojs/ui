import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Nav, Navbar} from "@xso/ui";
import {drawerNav, menuItem, navItem, navItems} from "../helpers";

function NavExample() {
    this.view(() => [
        { h3: { _: 'Nav' } },
        { p: { _: 'Build navbar navigation with Navbar.Nav, which wraps Nav with bar: true. Navbar navigation grows to fill available horizontal space and uses Drawer for responsive mobile menus.' } },
        { h4: { _: 'List-based nav' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'sm', class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarNav' } },
                        drawerNav({
                            id: 'navbarNav',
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

                function NavbarNavExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'sm', class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarNav' } },
                                { [Drawer]: {
                                    id: 'navbarNav',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarNavLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarNavLabel', _: 'Menu' } },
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

                export default com(NavbarNavExample);
            `
        } },
        { h4: { _: 'Without list items' } },
        { p: { _: 'Because navbar navigation is class-based, set tag to "nav" on Navbar.Nav and place Nav.Link elements directly inside it.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'sm', class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarNavAltMarkup' } },
                        drawerNav({
                            id: 'navbarNavAltMarkup',
                            body: { [Navbar.Nav]: { tag: 'nav', pills: true, _: [
                                { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } },
                                { [Nav.Link]: { href: '#', _: 'Features' } },
                                { [Nav.Link]: { href: '#', _: 'Pricing' } },
                                { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                            ] } },
                        }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarNavElementExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'sm', class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarNavAltMarkup' } },
                                { [Drawer]: {
                                    id: 'navbarNavAltMarkup',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarNavAltMarkupLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarNavAltMarkupLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { tag: 'nav', pills: true, _: [
                                                { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } },
                                                { [Nav.Link]: { href: '#', _: 'Features' } },
                                                { [Nav.Link]: { href: '#', _: 'Pricing' } },
                                                { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarNavElementExample);
            `
        } },
        { h4: { _: 'Menus' } },
        { p: { _: 'Place a Menu inside a Nav.Item after its toggle trigger to add dropdown navigation.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarNavMenu' } },
                        drawerNav({
                            id: 'navbarNavMenu',
                            body: { [Navbar.Nav]: { _: [
                                navItem('Home', { active: true }),
                                navItem('Features'),
                                navItem('Pricing'),
                                menuItem('Menu link'),
                            ] } },
                        }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Menu, Nav, Navbar} from "@xso/ui";

                function NavbarNavMenuExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarNavMenu' } },
                                { [Drawer]: {
                                    id: 'navbarNavMenu',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarNavMenuLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarNavMenuLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                                { [Nav.Item]: { _: [
                                                    { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Menu link' } },
                                                    { [Menu]: { _: [
                                                        { [Menu.Item]: { href: '#', _: 'Action' } },
                                                        { [Menu.Item]: { href: '#', _: 'Another action' } },
                                                        { [Menu.Item]: { href: '#', _: 'Something else here' } },
                                                    ] } },
                                                ] } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarNavMenuExample);
            `
        } },
    ]);
}

export default com(NavExample);
