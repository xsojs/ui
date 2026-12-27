import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Switch, Field} from "@xso/ui";

const themes = ['primary', 'accent', 'success', 'danger', 'warning', 'info', 'inverse', 'secondary'];

function Switches() {
    this.view(() => [
        { h3: { _: 'Switches' } },
        { p: { _: 'Switch wraps a checkbox with role switch in .switch. Use Field to pair it with a label.' } },
        { [ExampleBlock]: {
            example: [
                { [Switch]: { ariaLabel: 'Email notifications' } },
                { [Field]: { label: 'Default switch', input: { [Switch]: {} } } },
            ],
            code: `
                import com from "@xso/com";

                import {Switch, Field} from "@xso/ui";

                function SwitchExample() {
                    this.view(() => [
                        { [Switch]: { ariaLabel: 'Email notifications' } },
                        { [Field]: {
                            label: 'Default switch',
                            input: { [Switch]: {} },
                        } },
                    ]);
                }

                export default com(SwitchExample);
            `
        } },
        { h4: { _: 'Theme colors' } },
        { p: { _: 'Set theme on Switch to change the checked color.' } },
        { [ExampleBlock]: {
            example: themes.map((theme) => ({
                [Field]: {
                    label: `Example ${theme} switch`,
                    input: { [Switch]: { theme, checked: true } },
                },
            })),
            code: `
                import com from "@xso/com";

                import {Switch, Field} from "@xso/ui";

                function SwitchThemeExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Example primary switch',
                            input: { [Switch]: { theme: 'primary', checked: true } },
                        } },
                    ]);
                }

                export default com(SwitchThemeExample);
            `
        } },
        { h4: { _: 'Disabled, sizes, and width' } },
        { p: { _: 'Set disabled to disable a Switch, size to sm or lg, or style CSS variables to customize width.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Disabled switch', input: { [Switch]: { disabled: true } } } },
                { [Field]: { label: 'Small switch', input: { [Switch]: { size: 'sm' } } } },
                { [Field]: { label: 'Default switch', input: { [Switch]: {} } } },
                { [Field]: { label: 'Large switch', input: { [Switch]: { size: 'lg' } } } },
                { [Field]: {
                    label: 'Custom width switch',
                    input: { [Switch]: {
                        style: {
                            '--bs-switch-width': '2.75rem',
                            '--bs-switch-indicator-width': '1.5rem',
                        },
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Switch, Field} from "@xso/ui";

                function SwitchOptionsExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Disabled switch',
                            input: { [Switch]: { disabled: true } },
                        } },
                        { [Field]: {
                            label: 'Large switch',
                            input: { [Switch]: { size: 'lg' } },
                        } },
                        { [Field]: {
                            label: 'Custom width switch',
                            input: { [Switch]: {
                                style: { '--bs-switch-width': '2.75rem' },
                            } },
                        } },
                    ]);
                }

                export default com(SwitchOptionsExample);
            `
        } },
    ]);
}

export default com(Switches);
