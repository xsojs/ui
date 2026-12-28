import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav, menuItem, navItem, searchForm} from "../helpers";

function Dark() {
    this.view(() => [
        { h3: { _: 'Dark navbar' } },
        { p: { _: 'Set dark to true to add data-bs-theme="dark" to the navbar. Use theme to apply another Bootstrap color mode.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'md', dark: true, class: 'bg-1', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Dark navbar' } },
                        { [Navbar.Toggler]: { target: '#navbarDarkDrawer' } },
                        drawerNav({
                            id: 'navbarDarkDrawer',
                            body: [
                                { [Navbar.Nav]: { class: 'me-auto', _: [
                                    navItem('Home', { active: true }),
                                    navItem('Link'),
                                    menuItem('Menu'),
                                    navItem('Disabled', { disabled: true }),
                                ] } },
                                searchForm({
                                    class: 'hstack gap-2',
                                    inputClass: '',
                                    icon: true,
                                    buttonMode: 'solid',
                                    buttonTheme: 'secondary',
                                }),
                            ],
                        }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Icon, Input, Menu, Nav, Navbar} from "@xso/ui";

                function NavbarDarkExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'md', dark: true, class: 'bg-1', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Dark navbar' } },
                                { [Navbar.Toggler]: { target: '#navbarDarkDrawer' } },
                                { [Drawer]: {
                                    id: 'navbarDarkDrawer',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarDarkDrawerLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarDarkDrawerLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: [
                                            { [Navbar.Nav]: { class: 'me-auto', _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                                { [Nav.Item]: { _: [
                                                    { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Menu' } },
                                                    { [Menu]: { _: [
                                                        { [Menu.Item]: { href: '#', _: 'Action' } },
                                                        { [Menu.Item]: { href: '#', _: 'Another action' } },
                                                        { [Menu.Item]: { href: '#', _: 'Something else here' } },
                                                    ] } },
                                                ] } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                            ] } },
                                            { form: { class: 'hstack gap-2', role: 'search', _: [
                                                { [Input]: { type: 'search', placeholder: 'Search', ariaLabel: 'Search' } },
                                                { [Button]: { mode: 'solid', theme: 'secondary', type: 'submit', icon: true, ariaLabel: 'Search', _: { [Icon]: { key: 'search' } } } },
                                            ] } },
                                        ] } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarDarkExample);
            `
        } },
    ]);
}

export default com(Dark);
