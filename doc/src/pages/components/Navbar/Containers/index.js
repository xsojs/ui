import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";

function Containers() {
    this.view(() => [
        { h3: { _: 'Containers' } },
        { p: { _: 'Navbar contents are fluid by default. Place Container inside Navbar to center its contents, or wrap the Navbar in a Container and keep an inner Container.' } },
        { h4: { _: 'Outer container' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: { _: [
                    { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                        { [Container]: { fluid: true, _: [
                            { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Navbar} from "@xso/ui";

                function NavbarOuterContainerExample() {
                    this.view(() => [
                        { [Container]: { _: [
                            { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                                { [Container]: { fluid: true, _: [
                                    { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarOuterContainerExample);
            `
        } },
        { h4: { _: 'Responsive container' } },
        { p: { _: 'Set span on Container to use a responsive container such as md:container.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                    { [Container]: { span: 'md', _: [
                        { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Navbar} from "@xso/ui";

                function NavbarResponsiveContainerExample() {
                    this.view(() => [
                        { [Navbar]: { expand: 'lg', class: 'bg-1 fg-2', _: [
                            { [Container]: { span: 'md', _: [
                                { [Navbar.Brand]: { href: '#', _: 'Navbar' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarResponsiveContainerExample);
            `
        } },
    ]);
}

export default com(Containers);
