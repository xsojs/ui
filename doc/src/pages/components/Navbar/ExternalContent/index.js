import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav} from "../helpers";

function ExternalContent() {
    this.view(() => [
        { h3: { _: 'External content' } },
        { p: { _: 'A Navbar.Toggler can target a Drawer that sits outside the Navbar. Match the toggler target selector to the Drawer id; Navbar.Toggler derives aria-controls automatically.' } },
        { [ExampleBlock]: {
            example: [
                drawerNav({
                    id: 'navbarToggleExternalContent',
                    placement: 'top',
                    dark: true,
                    title: 'Collapsed content',
                    body: { span: { class: 'fg-2', _: 'Toggleable via the navbar toggler.' } },
                }),
                { [Navbar]: { class: 'bg-1', _: [
                    { [Container]: { fluid: true, _: [
                        { [Navbar.Toggler]: { target: '#navbarToggleExternalContent' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Navbar} from "@xso/ui";

                function NavbarExternalContentExample() {
                    this.view(() => [
                        { [Drawer]: {
                            id: 'navbarToggleExternalContent',
                            placement: 'top',
                            dark: true,
                            ariaLabelledBy: 'navbarToggleExternalContentLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'navbarToggleExternalContentLabel', _: 'Collapsed content' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    span: { class: 'fg-2', _: 'Toggleable via the navbar toggler.' },
                                } } },
                            ],
                        } },
                        { [Navbar]: { class: 'bg-1', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Toggler]: { target: '#navbarToggleExternalContent' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarExternalContentExample);
            `
        } },
        { p: { _: 'When the target content sits before the toggler in the document, consider moving focus to the opened content with additional JavaScript so keyboard and assistive technology users can find it.' } },
    ]);
}

export default com(ExternalContent);
