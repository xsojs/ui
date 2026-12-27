import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function toggleLabel(type, name, label, { checked = false, disabled = false, theme = 'primary' } = {}) {
    return { label: {
        class: `btn-check btn-outline theme-${theme}`,
        _: [
            { input: {
                type,
                ...(name ? { name } : {}),
                autocomplete: 'off',
                ...(checked ? { checked: true } : {}),
                ...(disabled ? { disabled: true } : {}),
            } },
            label,
        ],
    } };
}

function ToggleButtons() {
    this.view(() => [
        { h3: { _: 'Toggle buttons' } },
        { h4: { _: 'Checkbox' } },
        { p: { _: 'Group checkbox toggle buttons in Button.Group. Any number of buttons can be checked.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Basic checkbox toggle button group', _: [
                    toggleLabel('checkbox', null, 'Check 1'),
                    toggleLabel('checkbox', null, 'Check 2'),
                    toggleLabel('checkbox', null, 'Check 3'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function CheckboxGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Basic checkbox toggle button group', _: [
                            { label: { class: 'btn-check btn-outline theme-primary', _: [
                                { input: { type: 'checkbox', autocomplete: 'off' } },
                                'Check 1',
                            ] } },
                            { label: { class: 'btn-check btn-outline theme-primary', _: [
                                { input: { type: 'checkbox', autocomplete: 'off' } },
                                'Check 2',
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CheckboxGroupExample);
            `
        } },
        { h4: { _: 'Radio' } },
        { p: { _: 'Radio toggle button groups can only have one button checked at a time. Use the same name on all radio inputs.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Basic radio toggle button group', _: [
                    toggleLabel('radio', 'btnradio', 'Radio 1', { checked: true }),
                    toggleLabel('radio', 'btnradio', 'Radio 2'),
                    toggleLabel('radio', 'btnradio', 'Radio 3'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function RadioGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Basic radio toggle button group', _: [
                            { label: { class: 'btn-check btn-outline theme-primary', _: [
                                { input: { type: 'radio', name: 'btnradio', autocomplete: 'off', checked: true } },
                                'Radio 1',
                            ] } },
                            { label: { class: 'btn-check btn-outline theme-primary', _: [
                                { input: { type: 'radio', name: 'btnradio', autocomplete: 'off' } },
                                'Radio 2',
                            ] } },
                        ] } },
                    ]);
                }

                export default com(RadioGroupExample);
            `
        } },
        { h4: { _: 'Disabled radio group' } },
        { p: { _: 'A disabled radio group still shows the selected option.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Disabled radio toggle button group', _: [
                    toggleLabel('radio', 'btnradio-disabled', 'Radio 1', { checked: true, disabled: true, theme: 'secondary' }),
                    toggleLabel('radio', 'btnradio-disabled', 'Radio 2', { disabled: true, theme: 'secondary' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function DisabledRadioGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Disabled radio toggle button group', _: [
                            { label: { class: 'btn-check btn-outline theme-secondary', _: [
                                { input: { type: 'radio', name: 'btnradio-disabled', autocomplete: 'off', disabled: true, checked: true } },
                                'Radio 1',
                            ] } },
                            { label: { class: 'btn-check btn-outline theme-secondary', _: [
                                { input: { type: 'radio', name: 'btnradio-disabled', autocomplete: 'off', disabled: true } },
                                'Radio 2',
                            ] } },
                        ] } },
                    ]);
                }

                export default com(DisabledRadioGroupExample);
            `
        } },
    ]);
}

export default com(ToggleButtons);
