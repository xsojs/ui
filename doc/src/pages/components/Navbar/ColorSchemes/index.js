import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Nav, Navbar} from "@xso/ui";
import {navItems} from "../helpers";

function colorNavbar(props, brand) {
    return { [Navbar]: {
        expand: 'md',
        ...props,
        _: [
            { [Container]: { fluid: true, _: [
                { [Navbar.Brand]: { href: '#', _: brand } },
                { [Navbar.Nav]: { _: navItems(['Home', 'Features', 'Pricing', 'About'], (label, index) => (
                    index === 0 ? { active: true } : {}
                )) } },
            ] } },
        ],
    } };
}

function ColorSchemes() {
    const codeNavbar = (props, brand) => `
                { [Navbar]: { expand: 'md'${Object.keys(props).reduce((a, k)=> a + ', '+ k +': '+ (typeof(props[k]) === 'string' ? '\''+ props[k] +'\'' : props[k]), '')}, _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: '${brand}' } },
                        { [Navbar.Nav]: { _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'About' } } } },
                        ] } },
                    ] } },
                ] },`;
    this.view(() => [
        { h3: { _: 'Color schemes' } },
        { p: { _: 'The default navbar is light. Set dark to true or set theme to "dark" for dark navbars, and combine with background classes such as bg-1 or bg-primary.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-2', _: [
                    colorNavbar({ dark: true }, 'Navbar'),
                    colorNavbar({ dark: true, class: 'bg-primary' }, 'Navbar'),
                    colorNavbar({ theme: 'light', class: 'bg-1' }, 'Navbar'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Nav, Navbar} from "@xso/ui";

                function NavbarColorSchemesExample() {
                    this.view(() => [
                        { div: { class: 'vstack gap-2', _: [${codeNavbar({ dark: true }, 'Navbar')}${codeNavbar({ dark: true, class: 'bg-primary' }, 'Navbar')}${codeNavbar({ theme: 'light', class: 'bg-1' }, 'Navbar')}
                        ] } },
                    ]);
                }

                export default com(NavbarColorSchemesExample);
            `
        } },
    ]);
}

export default com(ColorSchemes);
