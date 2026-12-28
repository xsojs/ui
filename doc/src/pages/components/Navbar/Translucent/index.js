import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {navItems} from "../helpers";

function Translucent() {
    this.view(() => [
        { h3: { _: 'Translucent navbar' } },
        { p: { _: 'Set translucent to true to add navbar-translucent and blur and saturate the background. This works well with positioned navbars over content, such as fixed or sticky navbars.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'md', translucent: true, dark: true, _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        { [Navbar.Nav]: { _: navItems(['Home', 'Features', 'Pricing'], (label, index) => (
                            index === 0 ? { active: true } : {}
                        )) } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Nav, Navbar} from "@xso/ui";

                function NavbarTranslucentExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'md', translucent: true, dark: true, _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                { [Navbar.Nav]: { _: [
                                    { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                    { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                    { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarTranslucentExample);
            `
        } },
    ]);
}

export default com(Translucent);
