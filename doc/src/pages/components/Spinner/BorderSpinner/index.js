import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, Button, Spinner} from "@xso/ui";

function BorderSpinner() {
    this.view(() => [
        { h3: { _: 'Border spinner' } },
        { p: { _: 'Use the default border spinner for a lightweight loading indicator. Place Spinner inside Badge or Button with ariaHidden set to true and provide a separate status label.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap align-items-center gap-3', _: [
                    { [Spinner]: {} },
                    { [Badge]: { theme: 'primary', _: [
                        { [Spinner]: { ariaHidden: true } },
                        { span: { role: 'status', _: 'Loading' } },
                    ] } },
                    { [Button]: { mode: 'subtle', theme: 'primary', disabled: true, _: [
                        { [Spinner]: { ariaHidden: true } },
                        { span: { role: 'status', _: 'Loading…' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, Button, Spinner} from "@xso/ui";

                function SpinnerBorderExample() {
                    this.view(() => [
                        { [Spinner]: {} },
                        { [Badge]: { theme: 'primary', _: [
                            { [Spinner]: { ariaHidden: true } },
                            { span: { role: 'status', _: 'Loading' } },
                        ] } },
                        { [Button]: { mode: 'subtle', theme: 'primary', disabled: true, _: [
                            { [Spinner]: { ariaHidden: true } },
                            { span: { role: 'status', _: 'Loading…' } },
                        ] } },
                    ]);
                }

                export default com(SpinnerBorderExample);
            `
        } },
    ]);
}

export default com(BorderSpinner);
