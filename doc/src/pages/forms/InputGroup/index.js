import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Input, Select, Button, Field, Checkbox, Radio} from "@xso/ui";

function InputGroupPage() {
    this.view(() => [
        { h1: { _: 'Input group' } },
        { p: { _: 'Use Input.Group to attach text, buttons, and other controls to inputs. Compose add-ons with Input.Group.Text.' } },
        { h3: { _: 'Basic example' } },
        { [ExampleBlock]: {
            example: [
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { id: 'basic-addon1', _: '@' } },
                    { [Input]: { placeholder: 'Username', ariaLabel: 'Username', ariaDescribedBy: 'basic-addon1' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input]: { placeholder: 'Recipient’s username', ariaLabel: 'Recipient’s username', ariaDescribedBy: 'basic-addon2' } },
                    { [Input.Group.Text]: { id: 'basic-addon2', _: '@example.com' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Input} from "@xso/ui";

                function InputGroupExample() {
                    this.view(() => [
                        { [Input.Group]: { _: [
                            { [Input.Group.Text]: { _: '@' } },
                            { [Input]: { placeholder: 'Username' } },
                        ] } },
                    ]);
                }

                export default com(InputGroupExample);
            `
        } },
        { h3: { _: 'With form field' } },
        { p: { _: 'Wrap Input.Group in Field to pair it with a label and description text.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Your vanity URL',
                    input: { [Input.Group]: { _: [
                        { [Input.Group.Text]: { _: 'https://example.com/' } },
                        { [Input]: { placeholder: 'username' } },
                    ] } },
                    text: 'Choose a unique URL for your profile.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function InputGroupFieldExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Your vanity URL',
                            input: { [Input.Group]: { _: [
                                { [Input.Group.Text]: { _: 'https://example.com/' } },
                                { [Input]: { placeholder: 'username' } },
                            ] } },
                            text: 'Choose a unique URL for your profile.',
                        } },
                    ]);
                }

                export default com(InputGroupFieldExample);
            `
        } },
        { h3: { _: 'Examples' } },
        { p: { _: 'Buttons, selects, file inputs, checks, and multiple controls can be placed inside Input.Group. Buttons use the input-group-btn class.' } },
        { [ExampleBlock]: {
            example: [
                { [Input.Group]: { _: [
                    { [Button]: { mode: 'outline', theme: 'secondary', class: 'input-group-btn', _: 'Button' } },
                    { [Input]: { ariaLabel: 'Example text with button addon' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: 'With textarea' } },
                    { [Input]: { type: 'textarea', ariaLabel: 'With textarea' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { tag: 'label', for: 'inputGroupSelect01', _: 'Options' } },
                    { [Select]: { id: 'inputGroupSelect01', _: [
                        { [Select.Option]: { selected: true, _: 'Choose...' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                    ] } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { tag: 'label', for: 'inputGroupFile01', _: 'Upload' } },
                    { [Input]: { type: 'file', id: 'inputGroupFile01' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: { [Checkbox]: { ariaLabel: 'Checkbox for following text input' } } } },
                    { [Input]: { ariaLabel: 'Text input with checkbox' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: { [Radio]: { ariaLabel: 'Radio button for following text input' } } } },
                    { [Input]: { ariaLabel: 'Text input with radio button' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Input, Select, Button} from "@xso/ui";

                function InputGroupExamples() {
                    this.view(() => [
                        { [Input.Group]: { _: [
                            { [Button]: { mode: 'outline', theme: 'secondary', class: 'input-group-btn', _: 'Button' } },
                            { [Input]: { ariaLabel: 'Example text with button addon' } },
                        ] } },
                        { [Input.Group]: { _: [
                            { [Input.Group.Text]: { _: 'With textarea' } },
                            { [Input]: { type: 'textarea', ariaLabel: 'With textarea' } },
                        ] } },
                    ]);
                }

                export default com(InputGroupExamples);
            `
        } },
        { h3: { _: 'Multiple inputs and addons' } },
        { p: { _: 'Place multiple inputs or add-ons in one Input.Group. Validation styles apply to input groups with a single input.' } },
        { [ExampleBlock]: {
            example: [
                { [Input.Group]: { _: [
                    { [Input]: { ariaLabel: 'First name' } },
                    { [Input]: { ariaLabel: 'Middle name' } },
                    { [Input]: { ariaLabel: 'Last name' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: '$' } },
                    { [Input.Group.Text]: { _: '0.00' } },
                    { [Input]: { ariaLabel: 'Dollar amount (with dot and two decimal places)' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: '$' } },
                    { [Input]: { ariaLabel: 'Amount (to the nearest dollar)' } },
                    { [Input.Group.Text]: { _: '.00' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Input} from "@xso/ui";

                function InputGroupMultipleExample() {
                    this.view(() => [
                        { [Input.Group]: { _: [
                            { [Input]: { ariaLabel: 'First name' } },
                            { [Input]: { ariaLabel: 'Last name' } },
                        ] } },
                        { [Input.Group]: { _: [
                            { [Input.Group.Text]: { _: '$' } },
                            { [Input]: { ariaLabel: 'Amount' } },
                            { [Input.Group.Text]: { _: '.00' } },
                        ] } },
                    ]);
                }

                export default com(InputGroupMultipleExample);
            `
        } },
        { h3: { _: 'Sizing' } },
        { p: { _: 'Set size on Input.Group to sm or lg. The size applies to all controls in the group.' } },
        { [ExampleBlock]: {
            example: [
                { [Input.Group]: { size: 'sm', _: [
                    { [Input.Group.Text]: { _: 'Small' } },
                    { [Input]: { ariaLabel: 'Small input group' } },
                ] } },
                { [Input.Group]: { _: [
                    { [Input.Group.Text]: { _: 'Default' } },
                    { [Input]: { ariaLabel: 'Default input group' } },
                ] } },
                { [Input.Group]: { size: 'lg', _: [
                    { [Input.Group.Text]: { _: 'Large' } },
                    { [Input]: { ariaLabel: 'Large input group' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Input} from "@xso/ui";

                function InputGroupSizingExample() {
                    this.view(() => [
                        { [Input.Group]: { size: 'sm', _: [
                            { [Input.Group.Text]: { _: 'Small' } },
                            { [Input]: { ariaLabel: 'Small input group' } },
                        ] } },
                        { [Input.Group]: { size: 'lg', _: [
                            { [Input.Group.Text]: { _: 'Large' } },
                            { [Input]: { ariaLabel: 'Large input group' } },
                        ] } },
                    ]);
                }

                export default com(InputGroupSizingExample);
            `
        } },
        { h3: { _: 'CSS' } },
        { p: { _: 'Input group add-ons use CSS variables for padding, font size, colors, background, and border. Customize them with the style prop or custom CSS.' } },
    ]);
}

export default com(InputGroupPage);
