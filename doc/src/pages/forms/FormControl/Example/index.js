import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Input} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Use Field to pair a Label, Input, and optional Text. Input renders .form-control by default.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Email address',
                    input: { [Input]: { type: 'email', placeholder: 'name@example.com' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function FormControlExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Email address',
                            input: { [Input]: {
                                type: 'email',
                                placeholder: 'name@example.com',
                            } },
                        } },
                    ]);
                }

                export default com(FormControlExample);
            `
        } },
        { p: { _: 'Use Field with text to add helper content and link it with aria-describedby.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Email address',
                    input: { [Input]: { type: 'email', placeholder: 'name@example.com' } },
                    text: 'We’ll never share your email with anyone else.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function FormFieldExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Email address',
                            input: { [Input]: { type: 'email', placeholder: 'name@example.com' } },
                            text: 'We’ll never share your email with anyone else.',
                        } },
                    ]);
                }

                export default com(FormFieldExample);
            `
        } },
        { h4: { _: 'Textarea' } },
        { p: { _: 'Use Input with type textarea. Set rows to change the height.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Example textarea',
                    input: { [Input]: { type: 'textarea' } },
                } },
                { [Field]: {
                    label: 'Taller textarea',
                    input: { [Input]: { type: 'textarea', rows: 4 } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function TextareaExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Example textarea',
                            input: { [Input]: { type: 'textarea' } },
                        } },
                        { [Field]: {
                            label: 'Taller textarea',
                            input: { [Input]: { type: 'textarea', rows: 4 } },
                        } },
                    ]);
                }

                export default com(TextareaExample);
            `
        } },
    ]);
}

export default com(Example);
