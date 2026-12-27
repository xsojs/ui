import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Dividers() {
    this.view(() => [
        { h3: { _: 'Dividers' } },
        { p: { _: 'Set divider to true to add .btn-group-divider between solid buttons of the same theme. It works with vertical groups too.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-2', _: [
                    { [Button.Group]: { divider: true, ariaLabel: 'Basic example', _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                        { [Button]: { mode: 'solid', theme: 'primary', active: true, _: 'Active' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                    ] } },
                    { [Button.Group]: { divider: true, ariaLabel: 'Basic example', _: [
                        { [Button]: { mode: 'solid', theme: 'secondary', _: 'Left' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', _: 'Right' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function DividersExample() {
                    this.view(() => [
                        { [Button.Group]: { divider: true, ariaLabel: 'Basic example', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'primary', active: true, _: 'Active' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(DividersExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex align-items-start gap-2', _: [
                    { [Button.Group]: { vertical: true, divider: true, ariaLabel: 'Basic example', _: [
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                        { [Button]: { mode: 'solid', theme: 'primary', active: true, _: 'Active' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                    ] } },
                    { [Button.Group]: { vertical: true, divider: true, ariaLabel: 'Basic example', _: [
                        { [Button]: { mode: 'solid', theme: 'secondary', _: 'Left' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', _: 'Right' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function VerticalDividersExample() {
                    this.view(() => [
                        { [Button.Group]: { vertical: true, divider: true, ariaLabel: 'Basic example', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'primary', active: true, _: 'Active' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(VerticalDividersExample);
            `
        } },
    ]);
}

export default com(Dividers);
