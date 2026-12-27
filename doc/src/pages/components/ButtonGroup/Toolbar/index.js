import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, InputGroup, Input} from "@xso/ui";

function Toolbar() {
    this.view(() => [
        { h3: { _: 'Button toolbar' } },
        { p: { _: 'Use Button.Toolbar to combine Button.Group sets and other controls in a toolbar. It renders role toolbar with .btn-toolbar.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Toolbar]: { ariaLabel: 'Toolbar with button groups', _: [
                    { [Button.Group]: { ariaLabel: 'First group', _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: '1' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: '2' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: '3' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: '4' } },
                    ] } },
                    { [Button.Group]: { ariaLabel: 'Second group', _: [
                        { [Button]: { mode: 'solid', theme: 'secondary', _: '5' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', _: '6' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', _: '7' } },
                    ] } },
                    { [Button.Group]: { ariaLabel: 'Third group', _: [
                        { [Button]: { mode: 'solid', theme: 'info', _: '8' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ToolbarExample() {
                    this.view(() => [
                        { [Button.Toolbar]: { ariaLabel: 'Toolbar with button groups', _: [
                            { [Button.Group]: { ariaLabel: 'First group', _: [
                                { [Button]: { mode: 'solid', theme: 'primary', _: '1' } },
                                { [Button]: { mode: 'solid', theme: 'primary', _: '2' } },
                            ] } },
                            { [Button.Group]: { ariaLabel: 'Second group', _: [
                                { [Button]: { mode: 'solid', theme: 'secondary', _: '3' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ToolbarExample);
            `
        } },
        { p: { _: 'InputGroup components can be mixed with Button.Group in a toolbar. Use flex utilities such as justify-content-between for spacing.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-3 flex-column', _: [
                    { [Button.Toolbar]: { ariaLabel: 'Toolbar with button groups', _: [
                        { [Button.Group]: { ariaLabel: 'First group', _: [
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '1' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '2' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '3' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '4' } },
                        ] } },
                        { [InputGroup]: { _: [
                            { [InputGroup.Text]: { id: 'btnGroupAddon', _: '@' } },
                            { [Input]: { placeholder: 'Input group example', ariaLabel: 'Input group example', ariaDescribedBy: 'btnGroupAddon' } },
                        ] } },
                    ] } },
                    { [Button.Toolbar]: { class: 'justify-content-between', ariaLabel: 'Toolbar with button groups', _: [
                        { [Button.Group]: { ariaLabel: 'First group', _: [
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '1' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '2' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '3' } },
                            { [Button]: { mode: 'outline', theme: 'secondary', _: '4' } },
                        ] } },
                        { [InputGroup]: { _: [
                            { [InputGroup.Text]: { id: 'btnGroupAddon2', _: '@' } },
                            { [Input]: { placeholder: 'Input group example', ariaLabel: 'Input group example', ariaDescribedBy: 'btnGroupAddon2' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, InputGroup, Input} from "@xso/ui";

                function ToolbarInputGroupExample() {
                    this.view(() => [
                        { [Button.Toolbar]: { ariaLabel: 'Toolbar with button groups', _: [
                            { [Button.Group]: { ariaLabel: 'First group', _: [
                                { [Button]: { mode: 'outline', theme: 'secondary', _: '1' } },
                                { [Button]: { mode: 'outline', theme: 'secondary', _: '2' } },
                            ] } },
                            { [InputGroup]: { _: [
                                { [InputGroup.Text]: { _: '@' } },
                                { [Input]: { placeholder: 'Input group example' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ToolbarInputGroupExample);
            `
        } },
    ]);
}

export default com(Toolbar);
