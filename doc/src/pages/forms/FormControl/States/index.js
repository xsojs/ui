import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Input} from "@xso/ui";

function States() {
    this.view(() => [
        { h3: { _: 'States' } },
        { h4: { _: 'Disabled' } },
        { p: { _: 'Set disabled on Input to prevent interaction and apply disabled styling.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Disabled input',
                    input: { [Input]: { disabled: true, placeholder: 'Disabled input' } },
                } },
                { [Field]: {
                    label: 'Disabled readonly input',
                    input: { [Input]: { disabled: true, readonly: true, value: 'Disabled readonly input' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function DisabledExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Disabled input',
                            input: { [Input]: { disabled: true, placeholder: 'Disabled input' } },
                        } },
                    ]);
                }

                export default com(DisabledExample);
            `
        } },
        { h4: { _: 'Readonly' } },
        { p: { _: 'Set readonly to prevent editing while keeping the input focusable.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Readonly input',
                    input: { [Input]: { readonly: true, value: 'Readonly input here...' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function ReadonlyExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Readonly input',
                            input: { [Input]: { readonly: true, value: 'Readonly input here...' } },
                        } },
                    ]);
                }

                export default com(ReadonlyExample);
            `
        } },
        { h4: { _: 'Readonly plain text' } },
        { p: { _: 'Set plaintext to render .form-control-plaintext instead of .form-control.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Email',
                    input: { [Input]: { plaintext: true, readonly: true, value: 'email@example.com' } },
                } },
                { [Field]: {
                    label: 'Password',
                    input: { [Input]: { type: 'password' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function PlaintextExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Email',
                            input: { [Input]: { plaintext: true, readonly: true, value: 'email@example.com' } },
                        } },
                    ]);
                }

                export default com(PlaintextExample);
            `
        } },
    ]);
}

export default com(States);
