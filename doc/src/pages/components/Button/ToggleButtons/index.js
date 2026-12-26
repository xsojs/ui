import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";

function ToggleButtons() {
    this.view(() => [
        { h3: { _: 'Toggle buttons' } },
        { p: { _: 'Use a label with .btn-check and button classes, with a native checkbox or radio input inside. The input stays hidden while the label renders the button.' } },
        { div: { class: 'alert theme-info', role: 'alert', _: 'Because these are real inputs, screen readers announce the checked state. Use them when the control behaves like a checkbox or radio rather than a plain button.' } },
        { h4: { _: 'Checkboxes' } },
        { p: { _: 'Use checked, disabled, and autocomplete directly on the nested checkbox input.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'checkbox', checked: true, autocomplete: 'off' } },
                                'Checked',
                            ],
                        } },
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'checkbox', autocomplete: 'off' } },
                                'Toggle',
                            ],
                        } },
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'checkbox', disabled: true, autocomplete: 'off' } },
                                'Disabled',
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex flex-wrap gap-2',
                            _: [
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'checkbox', checked: true, autocomplete: 'off' } },
                                        'Checked',
                                    ],
                                } },
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'checkbox', autocomplete: 'off' } },
                                        'Toggle',
                                    ],
                                } },
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'checkbox', disabled: true, autocomplete: 'off' } },
                                        'Disabled',
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { h4: { _: 'Radios' } },
        { p: { _: 'Set the same name on radio inputs to let them toggle between each other. checked and disabled work the same way.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'radio', name: 'options', autocomplete: 'off', checked: true } },
                                'Checked',
                            ],
                        } },
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'radio', name: 'options', autocomplete: 'off' } },
                                'Toggle',
                            ],
                        } },
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'radio', name: 'options', disabled: true, autocomplete: 'off' } },
                                'Disabled',
                            ],
                        } },
                        { label: {
                            class: 'btn-check btn-solid theme-primary',
                            _: [
                                { input: { type: 'radio', name: 'options', autocomplete: 'off' } },
                                'Toggle',
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex flex-wrap gap-2',
                            _: [
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'radio', name: 'options', autocomplete: 'off', checked: true } },
                                        'Checked',
                                    ],
                                } },
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'radio', name: 'options', autocomplete: 'off' } },
                                        'Toggle',
                                    ],
                                } },
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'radio', name: 'options', disabled: true, autocomplete: 'off' } },
                                        'Disabled',
                                    ],
                                } },
                                { label: {
                                    class: 'btn-check btn-solid theme-primary',
                                    _: [
                                        { input: { type: 'radio', name: 'options', autocomplete: 'off' } },
                                        'Toggle',
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(ToggleButtons);
