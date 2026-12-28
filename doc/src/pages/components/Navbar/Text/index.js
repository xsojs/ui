import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav, navItems} from "../helpers";

function Text() {
    this.view(() => [
        { h3: { _: 'Text' } },
        { p: { _: 'Use Navbar.Text for vertically centered strings of text inside a navbar.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Text]: { _: 'Navbar text with an inline element' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Navbar} from "@xso/ui";

                function NavbarTextExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Text]: { _: 'Navbar text with an inline element' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarTextExample);
            `
        } },
        { p: { _: 'Mix Navbar.Text with branding, responsive navigation, and drawers as needed.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'md', class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar w/ text' } },
                        { [Navbar.Toggler]: { target: '#navbarText' } },
                        drawerNav({
                            id: 'navbarText',
                            body: [
                                { [Navbar.Nav]: { class: 'me-auto mb-2 md:mb-0', _: navItems(['Home', 'Features', 'Pricing'], (label, index) => (
                                    index === 0 ? { active: true } : {}
                                )) } },
                                { [Navbar.Text]: { _: 'Navbar text with an inline element' } },
                            ],
                        }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarTextMixedExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'md', class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar w/ text' } },
                                { [Navbar.Toggler]: { target: '#navbarText' } },
                                { [Drawer]: {
                                    id: 'navbarText',
                                    placement: 'end',
                                    ariaLabelledBy: 'navbarTextLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarTextLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: [
                                            { [Navbar.Nav]: { class: 'me-auto mb-2 md:mb-0', _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                            ] } },
                                            { [Navbar.Text]: { _: 'Navbar text with an inline element' } },
                                        ] } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarTextMixedExample);
            `
        } },
    ]);
}

export default com(Text);
