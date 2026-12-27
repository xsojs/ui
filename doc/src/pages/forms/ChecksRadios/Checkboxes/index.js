import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Checkbox, Field} from "@xso/ui";

const themes = ['primary', 'accent', 'success', 'danger', 'warning', 'info', 'inverse', 'secondary'];

function Checkboxes() {
    this.view(() => [
        { h3: { _: 'Checkboxes' } },
        { p: { _: 'Checkbox renders a native checkbox with .check. Wrap it in Field to add a label and optional description.' } },
        { [ExampleBlock]: {
            example: [
                { [Checkbox]: { checked: true, ariaLabel: 'Select all rows' } },
                { [Field]: { label: 'Example checkbox', input: { [Checkbox]: {} } } },
                { [Field]: {
                    label: 'Example checkbox with description',
                    input: { [Checkbox]: {} },
                    text: 'Supporting description for the above label.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Checkbox, Field} from "@xso/ui";

                function CheckboxExample() {
                    this.view(() => [
                        { [Checkbox]: { checked: true, ariaLabel: 'Select all rows' } },
                        { [Field]: {
                            label: 'Example checkbox',
                            input: { [Checkbox]: {} },
                        } },
                    ]);
                }

                export default com(CheckboxExample);
            `
        } },
        { h4: { _: 'Theme colors' } },
        { p: { _: 'Set theme on Checkbox to change the checked color.' } },
        { [ExampleBlock]: {
            example: themes.map((theme) => ({
                [Field]: {
                    label: `Example ${theme} checkbox`,
                    input: { [Checkbox]: { theme, checked: true } },
                },
            })),
            code: `
                import com from "@xso/com";

                import {Checkbox, Field} from "@xso/ui";

                function CheckboxThemeExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Example primary checkbox',
                            input: { [Checkbox]: { theme: 'primary', checked: true } },
                        } },
                    ]);
                }

                export default com(CheckboxThemeExample);
            `
        } },
        { h4: { _: 'Disabled and sizes' } },
        { p: { _: 'Set disabled to disable a Checkbox. Set size to sm or lg for smaller or larger controls.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Disabled checkbox', input: { [Checkbox]: { disabled: true } } } },
                { [Field]: { label: 'Small checkbox', input: { [Checkbox]: { size: 'sm', checked: true } } } },
                { [Field]: { label: 'Default checkbox', input: { [Checkbox]: { checked: true } } } },
                { [Field]: { label: 'Large checkbox', input: { [Checkbox]: { size: 'lg', checked: true } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Checkbox, Field} from "@xso/ui";

                function CheckboxSizesExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Disabled checkbox',
                            input: { [Checkbox]: { disabled: true } },
                        } },
                        { [Field]: {
                            label: 'Large checkbox',
                            input: { [Checkbox]: { size: 'lg', checked: true } },
                        } },
                    ]);
                }

                export default com(CheckboxSizesExample);
            `
        } },
    ]);
}

export default com(Checkboxes);
