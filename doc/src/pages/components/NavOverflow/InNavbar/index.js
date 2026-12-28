import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Nav, Navbar} from "@xso/ui";
import {navItems} from "../helpers";

const labels = ['Home', 'Features', 'Pricing', 'About', 'Contact', 'Support', 'Docs'];

function InNavbar() {
    this.view(() => [
        { h3: { _: 'In a navbar' } },
        { p: { _: 'Nav.Overflow also works inside Navbar for horizontal navigation that adapts to the available space.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'navbar-expand bg-1', _: [
                    { [Container]: { fluid: true, _: [
                        { a: { class: 'navbar-brand', href: '#', _: 'Brand' } },
                        { [Nav.Overflow]: { style: { maxWidth: '420px' }, _: [
                            { [Nav]: { bar: true, _: navItems(labels, (label, index) => (
                                index === 0 ? { active: true } : {}
                            )) } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Nav, Navbar} from "@xso/ui";

                function NavOverflowNavbarExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'navbar-expand bg-1', _: [
                            { [Container]: { fluid: true, _: [
                                { a: { class: 'navbar-brand', href: '#', _: 'Brand' } },
                                { [Nav.Overflow]: { _: [
                                    { [Nav]: { bar: true, _: [
                                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'About' } } } },
                                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Contact' } } } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowNavbarExample);
            `
        } },
    ]);
}

export default com(InNavbar);
