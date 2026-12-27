import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function StyleVariants() {
    this.view(() => [
        { h3: { _: 'Style variants' } },
        { p: { _: 'All Button styles work in Button.Group. Combine mode with divider to add separators where needed.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { divider: true, ariaLabel: 'Solid example', _: [
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Middle' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function SolidGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { divider: true, ariaLabel: 'Solid example', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Middle' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(SolidGroupExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Outlined example', _: [
                    { [Button]: { mode: 'outline', theme: 'primary', _: 'Left' } },
                    { [Button]: { mode: 'outline', theme: 'primary', _: 'Middle' } },
                    { [Button]: { mode: 'outline', theme: 'primary', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function OutlineGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Outlined example', _: [
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Middle' } },
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(OutlineGroupExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { divider: true, ariaLabel: 'Subtle example', _: [
                    { [Button]: { mode: 'subtle', theme: 'primary', _: 'Left' } },
                    { [Button]: { mode: 'subtle', theme: 'primary', _: 'Middle' } },
                    { [Button]: { mode: 'subtle', theme: 'primary', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function SubtleGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { divider: true, ariaLabel: 'Subtle example', _: [
                            { [Button]: { mode: 'subtle', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'subtle', theme: 'primary', _: 'Middle' } },
                            { [Button]: { mode: 'subtle', theme: 'primary', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(SubtleGroupExample);
            `
        } },
    ]);
}

export default com(StyleVariants);
