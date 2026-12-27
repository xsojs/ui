import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Radio, Field} from "@xso/ui";

const themes = ['primary', 'accent', 'success', 'danger', 'warning', 'info', 'inverse', 'secondary'];

function Radios() {
    this.view(() => [
        { h3: { _: 'Radios' } },
        { p: { _: 'Radio renders a native radio input with .radio. Use the same name on grouped radios and wrap them in Field for labels.' } },
        { [ExampleBlock]: {
            example: [
                { [Radio]: { name: 'radios', checked: true, ariaLabel: 'First option' } },
                { [Field]: { label: 'First example radio', input: { [Radio]: { name: 'radios' } } } },
                { [Field]: { label: 'Second example radio', input: { [Radio]: { name: 'radios' } } } },
                { [Field]: {
                    label: 'Radio with description',
                    input: { [Radio]: { name: 'radios' } },
                    text: 'Supporting description for the above label.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Radio, Field} from "@xso/ui";

                function RadioExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'First example radio',
                            input: { [Radio]: { name: 'radios' } },
                        } },
                        { [Field]: {
                            label: 'Second example radio',
                            input: { [Radio]: { name: 'radios' } },
                        } },
                    ]);
                }

                export default com(RadioExample);
            `
        } },
        { h4: { _: 'Theme colors' } },
        { p: { _: 'Set theme on Radio to change the checked color.' } },
        { [ExampleBlock]: {
            example: themes.map((theme) => ({
                [Field]: {
                    label: `Example ${theme} radio`,
                    input: { [Radio]: { theme, name: `radio-${theme}`, checked: true } },
                },
            })),
            code: `
                import com from "@xso/com";

                import {Radio, Field} from "@xso/ui";

                function RadioThemeExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Example primary radio',
                            input: { [Radio]: { theme: 'primary', checked: true } },
                        } },
                    ]);
                }

                export default com(RadioThemeExample);
            `
        } },
        { h4: { _: 'Disabled and sizes' } },
        { p: { _: 'Set disabled to disable a Radio. Set size to sm or lg for smaller or larger controls.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Disabled radio', input: { [Radio]: { name: 'radio-disabled', disabled: true } } } },
                { [Field]: { label: 'Small radio', input: { [Radio]: { name: 'radio-size', size: 'sm', checked: true } } } },
                { [Field]: { label: 'Default radio', input: { [Radio]: { name: 'radio-size-default', checked: true } } } },
                { [Field]: { label: 'Large radio', input: { [Radio]: { name: 'radio-size-lg', size: 'lg', checked: true } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Radio, Field} from "@xso/ui";

                function RadioStateExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Disabled radio',
                            input: { [Radio]: { disabled: true } },
                        } },
                        { [Field]: {
                            label: 'Large radio',
                            input: { [Radio]: { size: 'lg', checked: true } },
                        } },
                    ]);
                }

                export default com(RadioStateExample);
            `
        } },
    ]);
}

export default com(Radios);
