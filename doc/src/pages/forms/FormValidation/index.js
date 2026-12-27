import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Field, Input, Validity, Button, Select} from "@xso/ui";

function FormValidationPage() {
    this.view(() => [
        { h1: { _: 'Form validation' } },
        { p: { _: 'Use Bootstrap 6 validation styles with Field, Input, Select, and Validity. Client-side validation uses data-bs-validate; server-side validation uses is-valid and is-invalid.' } },
        { h3: { _: 'How it works' } },
        { ul: { _: [
            { li: { _: 'Add data-bs-validate to a form to enable :user-invalid styles after user interaction.' } },
            { li: { _: 'Set data-bs-validate="valid" to also show success styles for valid fields.' } },
            { li: { _: 'Use .is-invalid and .is-valid for server-side validation states.' } },
        ] } },
        { h3: { _: 'Custom styles' } },
        { p: { _: 'Use Field with required inputs and feedback to show custom validation messages.' } },
        { [ExampleBlock]: {
            example: [
                { form: {
                    class: 'grid gap-3',
                    novalidate: true,
                    'data-bs-validate': 'valid',
                    _: [
                        { [Field]: {
                            label: 'Name',
                            input: { [Input]: { required: true, value: 'Mark Otto' } },
                            feedback: 'Please enter your name.',
                        } },
                        { [Field]: {
                            label: 'Email',
                            input: { [Input]: { type: 'email', required: true, placeholder: 'name@example.com' } },
                            feedback: 'Please enter a valid email address.',
                        } },
                        { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input, Button} from "@xso/ui";

                function CustomValidationExample() {
                    this.view(() => [
                        { form: { class: 'grid gap-3', novalidate: true, 'data-bs-validate': 'valid', _: [
                            { [Field]: {
                                label: 'Name',
                                input: { [Input]: { required: true } },
                                feedback: 'Please enter your name.',
                            } },
                            { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                        ] } },
                    ]);
                }

                export default com(CustomValidationExample);
            `
        } },
        { h3: { _: 'Browser defaults' } },
        { p: { _: 'Use native required attributes with a form submit button to rely on browser validation feedback.' } },
        { [ExampleBlock]: {
            example: [
                { form: { class: 'grid gap-3', _: [
                    { [Field]: { label: 'Name', input: { [Input]: { required: true, value: 'Mark Otto' } } } },
                    { [Field]: { label: 'City', input: { [Input]: { required: true } } } },
                    { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input, Button} from "@xso/ui";

                function BrowserValidationExample() {
                    this.view(() => [
                        { form: { class: 'grid gap-3', _: [
                            { [Field]: { label: 'Name', input: { [Input]: { required: true } } } },
                            { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                        ] } },
                    ]);
                }

                export default com(BrowserValidationExample);
            `
        } },
        { h3: { _: 'Server-side' } },
        { p: { _: 'Set is-valid or is-invalid on the control and render Validity feedback beside it.' } },
        { [ExampleBlock]: {
            example: [
                { form: { class: 'grid gap-3', _: [
                    { [Field]: {
                        label: 'Name',
                        input: { [Input]: { class: 'is-valid', value: 'Mark Otto' } },
                        feedback: { [Validity]: { valid: true, _: 'Looks great!' } },
                    } },
                    { [Field]: {
                        label: 'City',
                        input: { [Input]: { class: 'is-invalid' } },
                        feedback: { [Validity]: { _: 'Please provide a city' } },
                    } },
                    { [Field]: {
                        label: 'State',
                        input: { [Select]: { class: 'is-invalid', _: [
                            { [Select.Option]: { disabled: true, selected: true, _: 'Choose…' } },
                            { [Select.Option]: { _: '...' } },
                        ] } },
                        feedback: { [Validity]: { _: 'Please select a state' } },
                    } },
                    { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input, Validity, Button} from "@xso/ui";

                function ServerValidationExample() {
                    this.view(() => [
                        { form: { class: 'grid gap-3', _: [
                            { [Field]: {
                                label: 'Name',
                                input: { [Input]: { class: 'is-valid', value: 'Mark Otto' } },
                                feedback: { [Validity]: { valid: true, _: 'Looks great!' } },
                            } },
                            { [Field]: {
                                label: 'City',
                                input: { [Input]: { class: 'is-invalid' } },
                                feedback: { [Validity]: { _: 'Please provide a city' } },
                            } },
                            { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                        ] } },
                    ]);
                }

                export default com(ServerValidationExample);
            `
        } },
        { h3: { _: 'Tooltips' } },
        { p: { _: 'Set tooltip on Validity to use valid-tooltip or invalid-tooltip instead of inline feedback.' } },
        { [ExampleBlock]: {
            example: [
                { form: {
                    class: 'grid gap-3',
                    novalidate: true,
                    'data-bs-validate': true,
                    _: [
                        { [Field]: {
                            label: 'Name',
                            input: { [Input]: { required: true, value: 'Mark Otto' } },
                            feedback: { [Validity]: { tooltip: true, _: 'Full name is required' } },
                        } },
                        { [Field]: {
                            label: 'City',
                            input: { [Input]: { required: true } },
                            feedback: { [Validity]: { tooltip: true, _: 'Please provide a city' } },
                        } },
                        { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input, Validity, Button} from "@xso/ui";

                function TooltipValidationExample() {
                    this.view(() => [
                        { form: { class: 'grid gap-3', novalidate: true, 'data-bs-validate': true, _: [
                            { [Field]: {
                                label: 'Name',
                                input: { [Input]: { required: true } },
                                feedback: { [Validity]: { tooltip: true, _: 'Full name is required' } },
                            } },
                            { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit form' } },
                        ] } },
                    ]);
                }

                export default com(TooltipValidationExample);
            `
        } },
        { h3: { _: 'Supported elements' } },
        { p: { _: 'Validation works with .form-control inputs, textareas, selects, checkboxes, radios, switches, range inputs, floating labels, adorned inputs, comboboxes, and input groups.' } },
        { h3: { _: 'CSS' } },
        { p: { _: 'Validation styles are generated from the validation state Sass map and theme colors. Override the CSS variables or Sass maps to customize feedback colors and tooltips.' } },
    ]);
}

export default com(FormValidationPage);
