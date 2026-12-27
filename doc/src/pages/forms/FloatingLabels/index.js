import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Floating, Label, Input, Select, InputGroup, Row, Col, Validity} from "@xso/ui";

function FloatingLabelsPage() {
    this.view(() => [
        { h1: { _: 'Floating labels' } },
        { p: { _: 'Use Floating with Label and Input or Select to create floating labels. A placeholder is required on textual inputs and the label must come first.' } },
        { h3: { _: 'Example' } },
        { [ExampleBlock]: {
            example: [
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingInput', floating: true, _: 'Email address' } },
                    { [Input]: { id: 'floatingInput', type: 'email', placeholder: 'name@example.com' } },
                ] } },
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingPassword', floating: true, _: 'Password' } },
                    { [Input]: { id: 'floatingPassword', type: 'password', placeholder: 'Password' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Floating, Label, Input} from "@xso/ui";

                function FloatingExample() {
                    this.view(() => [
                        { [Floating]: { _: [
                            { [Label]: { for: 'floatingInput', floating: true, _: 'Email address' } },
                            { [Input]: { id: 'floatingInput', type: 'email', placeholder: 'name@example.com' } },
                        ] } },
                    ]);
                }

                export default com(FloatingExample);
            `
        } },
        { p: { _: 'Labels float automatically when the input already has a value.' } },
        { [ExampleBlock]: {
            example: [
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingInputValue', floating: true, _: 'Input with value' } },
                    { [Input]: { id: 'floatingInputValue', type: 'email', placeholder: 'name@example.com', value: 'test@example.com' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Floating, Label, Input} from "@xso/ui";

                function FloatingValueExample() {
                    this.view(() => [
                        { [Floating]: { _: [
                            { [Label]: { for: 'floatingInputValue', floating: true, _: 'Input with value' } },
                            { [Input]: { id: 'floatingInputValue', type: 'email', placeholder: 'name@example.com', value: 'test@example.com' } },
                        ] } },
                    ]);
                }

                export default com(FloatingValueExample);
            `
        } },
        { h3: { _: 'Textareas, selects, and dates' } },
        { p: { _: 'Use type textarea or Select inside Floating. Set --bs-form-floating-height on Floating style to customize textarea height.' } },
        { [ExampleBlock]: {
            example: [
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingTextarea', floating: true, _: 'Comments' } },
                    { [Input]: { id: 'floatingTextarea', type: 'textarea', placeholder: 'Leave a comment here' } },
                ] } },
                { [Floating]: { style: { '--bs-form-floating-height': '100px' }, _: [
                    { [Label]: { for: 'floatingTextarea2', floating: true, _: 'Comments' } },
                    { [Input]: { id: 'floatingTextarea2', type: 'textarea', placeholder: 'Leave a comment here' } },
                ] } },
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingSelect', floating: true, _: 'Works with selects' } },
                    { [Select]: { id: 'floatingSelect', _: [
                        { [Select.Option]: { selected: true, _: 'Open this select menu' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                    ] } },
                ] } },
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingDate', floating: true, _: 'Date' } },
                    { [Input]: { id: 'floatingDate', type: 'date' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Floating, Label, Input, Select} from "@xso/ui";

                function FloatingElementsExample() {
                    this.view(() => [
                        { [Floating]: { _: [
                            { [Label]: { for: 'floatingTextarea', floating: true, _: 'Comments' } },
                            { [Input]: { id: 'floatingTextarea', type: 'textarea', placeholder: 'Leave a comment here' } },
                        ] } },
                        { [Floating]: { _: [
                            { [Label]: { for: 'floatingSelect', floating: true, _: 'Works with selects' } },
                            { [Select]: { id: 'floatingSelect', _: [
                                { [Select.Option]: { _: 'Open this select menu' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(FloatingElementsExample);
            `
        } },
        { h3: { _: 'Validation, disabled, readonly, and always floating' } },
        { p: { _: 'Floating supports validation states, disabled and readonly inputs, form-control-plaintext, and form-floating-always.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'form-field', _: [
                    { [Floating]: { _: [
                        { [Label]: { for: 'floatingInputInvalidFeedback', floating: true, _: 'Email address' } },
                        { [Input]: { id: 'floatingInputInvalidFeedback', type: 'email', placeholder: 'name@example.com', value: 'test@', class: 'is-invalid' } },
                    ] } },
                    { [Validity]: { _: 'Enter a valid email address.' } },
                ] } },
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingInputDisabled', floating: true, _: 'Email address' } },
                    { [Input]: { id: 'floatingInputDisabled', type: 'email', placeholder: 'name@example.com', disabled: true } },
                ] } },
                { [Floating]: { _: [
                    { [Label]: { for: 'floatingPlaintextInput', floating: true, _: 'Input with value' } },
                    { [Input]: { id: 'floatingPlaintextInput', type: 'email', plaintext: true, readonly: true, placeholder: 'name@example.com', value: 'name@example.com' } },
                ] } },
                { [Floating]: { always: true, _: [
                    { [Label]: { for: 'alwaysFloatingInput', floating: true, _: 'Email address' } },
                    { [Input]: { id: 'alwaysFloatingInput', type: 'email', placeholder: 'name@example.com' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Floating, Label, Input, Validity} from "@xso/ui";

                function FloatingStatesExample() {
                    this.view(() => [
                        { div: { class: 'form-field', _: [
                            { [Floating]: { _: [
                                { [Label]: { for: 'floatingInputInvalid', floating: true, _: 'Email address' } },
                                { [Input]: { id: 'floatingInputInvalid', type: 'email', class: 'is-invalid' } },
                            ] } },
                            { [Validity]: { _: 'Enter a valid email address.' } },
                        ] } },
                        { [Floating]: { always: true, _: [
                            { [Label]: { for: 'alwaysFloatingInput', floating: true, _: 'Email address' } },
                            { [Input]: { id: 'alwaysFloatingInput', type: 'email' } },
                        ] } },
                    ]);
                }

                export default com(FloatingStatesExample);
            `
        } },
        { h3: { _: 'Input groups and layout' } },
        { p: { _: 'Floating works inside InputGroup and inside grid columns.' } },
        { [ExampleBlock]: {
            example: [
                { [InputGroup]: { _: [
                    { [InputGroup.Text]: { _: '@' } },
                    { [Floating]: { _: [
                        { [Label]: { for: 'floatingInputGroup1', floating: true, _: 'Username' } },
                        { [Input]: { id: 'floatingInputGroup1', placeholder: 'Username' } },
                    ] } },
                ] } },
                { [Row]: { class: 'g-2', _: [
                    { [Col]: { md: true, _: { [Floating]: { _: [
                        { [Label]: { for: 'floatingInputGrid', floating: true, _: 'Email address' } },
                        { [Input]: { id: 'floatingInputGrid', type: 'email', placeholder: 'name@example.com', value: 'mdo@example.com' } },
                    ] } } } },
                    { [Col]: { md: true, _: { [Floating]: { _: [
                        { [Label]: { for: 'floatingSelectGrid', floating: true, _: 'Works with selects' } },
                        { [Select]: { id: 'floatingSelectGrid', _: [
                            { [Select.Option]: { selected: true, _: 'Open this select menu' } },
                        ] } },
                    ] } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {InputGroup, Floating, Label, Input, Row, Col, Select} from "@xso/ui";

                function FloatingLayoutExample() {
                    this.view(() => [
                        { [InputGroup]: { _: [
                            { [InputGroup.Text]: { _: '@' } },
                            { [Floating]: { _: [
                                { [Label]: { for: 'floatingInputGroup1', floating: true, _: 'Username' } },
                                { [Input]: { id: 'floatingInputGroup1', placeholder: 'Username' } },
                            ] } },
                        ] } },
                        { [Row]: { class: 'g-2', _: [
                            { [Col]: { md: true, _: { [Floating]: { _: [
                                { [Label]: { for: 'floatingInputGrid', floating: true, _: 'Email address' } },
                                { [Input]: { id: 'floatingInputGrid', type: 'email' } },
                            ] } } } },
                        ] } },
                    ]);
                }

                export default com(FloatingLayoutExample);
            `
        } },
        { h3: { _: 'CSS' } },
        { p: { _: 'Floating labels use CSS variables for height, padding, label transform, and transition. Customize them with Floating style.' } },
    ]);
}

export default com(FloatingLabelsPage);
