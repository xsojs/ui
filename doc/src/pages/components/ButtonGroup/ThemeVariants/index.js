import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function ThemeVariants() {
    this.view(() => [
        { h3: { _: 'Theme variants' } },
        { p: { _: 'Use theme on Button to apply a theme color to the buttons. Theme colors can be shared or mixed in one group.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Accent theme example', _: [
                    { [Button]: { mode: 'solid', theme: 'accent', _: 'Left' } },
                    { [Button]: { mode: 'solid', theme: 'accent', _: 'Middle' } },
                    { [Button]: { mode: 'solid', theme: 'accent', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ThemeGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Accent theme example', _: [
                            { [Button]: { mode: 'solid', theme: 'accent', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'accent', _: 'Middle' } },
                            { [Button]: { mode: 'solid', theme: 'accent', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(ThemeGroupExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Basic mixed styles example', _: [
                    { [Button]: { mode: 'solid', theme: 'danger', _: 'Left' } },
                    { [Button]: { mode: 'solid', theme: 'warning', _: 'Middle' } },
                    { [Button]: { mode: 'solid', theme: 'success', _: 'Right' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function MixedThemeGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Basic mixed styles example', _: [
                            { [Button]: { mode: 'solid', theme: 'danger', _: 'Left' } },
                            { [Button]: { mode: 'solid', theme: 'warning', _: 'Middle' } },
                            { [Button]: { mode: 'solid', theme: 'success', _: 'Right' } },
                        ] } },
                    ]);
                }

                export default com(MixedThemeGroupExample);
            `
        } },
    ]);
}

export default com(ThemeVariants);
