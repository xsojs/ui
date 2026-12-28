import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Image, Navbar} from "@xso/ui";
import {logoSvg} from "../helpers";

function Brand() {
    const logo = logoSvg();
    this.view(() => [
        { h3: { _: 'Brand' } },
        { p: { _: 'Use Navbar.Brand for your company, product, or project name. It works on links and other elements such as spans or headings.' } },
        { h4: { _: 'Text' } },
        { p: { _: 'Set href on Navbar.Brand for a link, or set tag to "span" and add heading utilities for a text heading.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                    ] } },
                ] } },
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { tag: 'span', class: 'mb-0 h1', _: 'Navbar' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Navbar} from "@xso/ui";

                function NavbarBrandTextExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                            ] } },
                        ] } },
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { tag: 'span', class: 'mb-0 h1', _: 'Navbar' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarBrandTextExample);
            `
        } },
        { h4: { _: 'Image' } },
        { p: { _: 'Place an Image inside Navbar.Brand to use an image as the brand.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: {
                            [Image]: { src: logo, alt: 'Bootstrap', width: 30, height: 24 },
                        } } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Image, Navbar} from "@xso/ui";

                function NavbarBrandImageExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: {
                                    [Image]: { src: 'logo.svg', alt: 'Bootstrap', width: 30, height: 24 },
                                } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarBrandImageExample);
            `
        } },
        { h4: { _: 'Image and text' } },
        { p: { _: 'Combine an Image and text inside Navbar.Brand with alignment utilities.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Brand]: { href: '#', _: [
                            { [Image]: { src: logo, alt: 'Logo', width: 30, height: 24, class: 'd-inline-block align-text-top' } },
                            ' Bootstrap',
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Image, Navbar} from "@xso/ui";

                function NavbarBrandImageTextExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: [
                                    { [Image]: { src: 'logo.svg', alt: 'Logo', width: 30, height: 24, class: 'd-inline-block align-text-top' } },
                                    ' Bootstrap',
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarBrandImageTextExample);
            `
        } },
    ]);
}

export default com(Brand);
