import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Input, Label, Text, Row, Col} from "@xso/ui";

function FormText() {
    this.view(() => [
        { h3: { _: 'Form text' } },
        { p: { _: 'Use Text or .form-text for help text. Field automatically links its text to the input with aria-describedby.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Password',
                    input: { [Input]: { type: 'password' } },
                    text: 'Your password must be 8–20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function FormTextExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Password',
                            input: { [Input]: { type: 'password' } },
                            text: 'Your password must be 8–20 characters long...',
                        } },
                    ]);
                }

                export default com(FormTextExample);
            `
        } },
        { p: { _: 'Inline form text can use any inline element with .form-text.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: {
                    class: 'g-3 align-items-center',
                    _: [
                        { [Col]: { auto: true, _: {
                            [Label]: { for: 'inputPassword6', colForm: true, _: 'Password' },
                        } } },
                        { [Col]: { auto: true, _: {
                            [Input]: { id: 'inputPassword6', type: 'password', ariaDescribedBy: 'passwordHelpInline' },
                        } } },
                        { [Col]: { auto: true, _: {
                            [Text]: { tag: 'span', id: 'passwordHelpInline', _: 'Must be 8–20 characters long.' },
                        } } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Label, Input, Text} from "@xso/ui";

                function InlineFormTextExample() {
                    this.view(() => [
                        { [Row]: {
                            class: 'g-3 align-items-center',
                            _: [
                                { [Col]: { auto: true, _: {
                                    [Label]: { for: 'inputPassword6', colForm: true, _: 'Password' },
                                } } },
                                { [Col]: { auto: true, _: {
                                    [Input]: { id: 'inputPassword6', type: 'password' },
                                } } },
                                { [Col]: { auto: true, _: {
                                    [Text]: { tag: 'span', _: 'Must be 8–20 characters long.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(InlineFormTextExample);
            `
        } },
    ]);
}

export default com(FormText);
