import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Container, Input, Navbar} from "@xso/ui";
import {searchForm} from "../helpers";

function Forms() {
    this.view(() => [
        { h3: { _: 'Forms' } },
        { p: { _: 'Place form controls and components inside Navbar. Immediate child elements use flex layout and default to space-between, so use utilities to adjust alignment when needed.' } },
        { h4: { _: 'Search form' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { [Container]: { fluid: true, _: searchForm() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Input, Navbar} from "@xso/ui";

                function NavbarSearchFormExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: { form: {
                                class: 'd-flex',
                                role: 'search',
                                _: [
                                    { [Input]: { type: 'search', placeholder: 'Search', ariaLabel: 'Search', class: 'me-2' } },
                                    { [Button]: { mode: 'outline', theme: 'success', type: 'submit', _: 'Search' } },
                                ],
                            } } } },
                        ] } },
                    ]);
                }

                export default com(NavbarSearchFormExample);
            `
        } },
        { h4: { _: 'Input group' } },
        { p: { _: 'Use Input.Group when the navbar contains an entire form or mostly form content.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { form: { class: 'container-fluid', _: [
                        { [Input.Group]: { _: [
                            { [Input.Group.Text]: { id: 'navbarBasicAddon1', _: '@' } },
                            { [Input]: { placeholder: 'Username', ariaLabel: 'Username', ariaDescribedBy: 'navbarBasicAddon1' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Input, Navbar} from "@xso/ui";

                function NavbarInputGroupExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { form: { class: 'container-fluid', _: [
                                { [Input.Group]: { _: [
                                    { [Input.Group.Text]: { _: '@' } },
                                    { [Input]: { placeholder: 'Username', ariaLabel: 'Username' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarInputGroupExample);
            `
        } },
        { h4: { _: 'Buttons' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { class: 'bg-1 fg-2', _: [
                    { form: { class: 'container-fluid justify-content-start', _: [
                        { [Button]: { mode: 'outline', theme: 'success', class: 'me-2', _: 'Main button' } },
                        { [Button]: { mode: 'outline', theme: 'secondary', size: 'sm', _: 'Smaller button' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Navbar} from "@xso/ui";

                function NavbarButtonsExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { form: { class: 'container-fluid justify-content-start', _: [
                                { [Button]: { mode: 'outline', theme: 'success', class: 'me-2', _: 'Main button' } },
                                { [Button]: { mode: 'outline', theme: 'secondary', size: 'sm', _: 'Smaller button' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarButtonsExample);
            `
        } },
    ]);
}

export default com(Forms);
