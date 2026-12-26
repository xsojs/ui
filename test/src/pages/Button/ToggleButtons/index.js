import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";

function ToggleButtons() {
    this.view(() => [
        { h3: { _: 'Toggle buttons' } },
        { p: { _: 'Create button-like checkboxes and radio buttons by adding .btn-check to a <label> element with button classes, with a checkbox or radio input nested inside. The input is visually hidden while the label provides the button appearance. These toggle buttons can further be grouped in a button group if needed.' } },
        { div: { class: 'alert theme-info', role: 'alert', _: 'Visually, these toggle buttons are identical to our JavaScript toggle buttons, but are conveyed differently by assistive technologies. Checkbox toggles will be announced by screen readers as "checked"/"not checked" as they are checkboxes under the hood. The JavaScript toggle buttons are announced as "button"/"button pressed". It’s up to you to decide which approach makes more sense for your use case.' } },
        { h4: { _: 'Checkboxes' } },
        { p: { _: 'Checkboxes can be checked, unchecked, or disabled. Checkbox-based toggle buttons only toggle a single button’s state.' } },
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
        { p: { _: 'Radios can be checked, unchecked, or disabled. Use radio-based toggle buttons to toggle states between a set of buttons that include input elements with the same name attribute value.' } },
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
