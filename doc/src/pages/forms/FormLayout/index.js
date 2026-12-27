import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Field, Input, Label, Row, Col, InputGroup, Select, Checkbox, Radio, Button} from "@xso/ui";

function FormLayoutPage() {
    this.view(() => [
        { h1: { _: 'Form layout' } },
        { p: { _: 'Use Field, Row, Col, and spacing utilities to build stacked, grid, horizontal, auto-sized, and inline form layouts.' } },
        { h3: { _: 'Utilities' } },
        { p: { _: 'Margin utilities and Field are the simplest way to group labels, controls, help text, and validation messages.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Example label', input: { [Input]: { placeholder: 'Example input placeholder' } } } },
                { [Field]: { label: 'Another label', input: { [Input]: { placeholder: 'Another input placeholder' } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function FormUtilitiesExample() {
                    this.view(() => [
                        { [Field]: { label: 'Example label', input: { [Input]: { placeholder: 'Example input placeholder' } } } },
                        { [Field]: { label: 'Another label', input: { [Input]: { placeholder: 'Another input placeholder' } } } },
                    ]);
                }

                export default com(FormUtilitiesExample);
            `
        } },
        { h3: { _: 'Form grid' } },
        { p: { _: 'Use Row and Col to create multi-column layouts. Add gutters with Row gutter props.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'g-3', _: [
                    { [Col]: { md: 6, _: { [Field]: { label: 'Email', input: { [Input]: { type: 'email' } } } } } },
                    { [Col]: { md: 6, _: { [Field]: { label: 'Password', input: { [Input]: { type: 'password' } } } } } },
                    { [Col]: { span: 12, _: { [Field]: { label: 'Address', input: { [Input]: { placeholder: '1234 Main St' } } } } } },
                    { [Col]: { md: 6, _: { [Field]: { label: 'City', input: { [Input]: {} } } } } },
                    { [Col]: { md: 4, _: { [Field]: { label: 'State', input: { [Select]: { _: [
                        { [Select.Option]: { selected: true, _: 'Choose...' } },
                        { [Select.Option]: { _: '...' } },
                    ] } } } } } },
                    { [Col]: { md: 2, _: { [Field]: { label: 'Zip', input: { [Input]: {} } } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Field, Input, Select} from "@xso/ui";

                function FormGridExample() {
                    this.view(() => [
                        { [Row]: { class: 'g-3', _: [
                            { [Col]: { md: 6, _: { [Field]: { label: 'Email', input: { [Input]: { type: 'email' } } } } } },
                            { [Col]: { md: 6, _: { [Field]: { label: 'Password', input: { [Input]: { type: 'password' } } } } } },
                        ] } },
                    ]);
                }

                export default com(FormGridExample);
            `
        } },
        { h3: { _: 'Horizontal form' } },
        { p: { _: 'Use Row with responsive Col widths and Label with colForm to create horizontal forms.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'mb-3', _: [
                    { [Label]: { for: 'inputEmail3', colForm: true, class: 'sm:col-2', _: 'Email' } },
                    { [Col]: { sm: 10, _: { [Input]: { id: 'inputEmail3', type: 'email' } } } },
                ] } },
                { [Row]: { class: 'mb-3', _: [
                    { [Label]: { for: 'inputPassword3', colForm: true, class: 'sm:col-2', _: 'Password' } },
                    { [Col]: { sm: 10, _: { [Input]: { id: 'inputPassword3', type: 'password' } } } },
                ] } },
                { [Row]: { class: 'mb-3', _: [
                    { [Col]: { sm: 10, offset: { sm: 2 }, _: { [Field]: {
                        label: 'Example checkbox',
                        input: { [Checkbox]: { id: 'gridCheck1' } },
                    } } } },
                ] } },
                { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Sign in' } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Label, Input, Field, Checkbox, Button} from "@xso/ui";

                function HorizontalFormExample() {
                    this.view(() => [
                        { [Row]: { class: 'mb-3', _: [
                            { [Label]: { for: 'inputEmail3', colForm: true, class: 'sm:col-2', _: 'Email' } },
                            { [Col]: { sm: 10, _: { [Input]: { id: 'inputEmail3', type: 'email' } } } },
                        ] } },
                        { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Sign in' } },
                    ]);
                }

                export default com(HorizontalFormExample);
            `
        } },
        { h3: { _: 'Horizontal form label sizing' } },
        { p: { _: 'Set size on Label when colForm is true to match form-control-sm or form-control-lg.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'mb-3', _: [
                    { [Label]: { for: 'colFormLabelSm', colForm: true, size: 'sm', class: 'sm:col-2', _: 'Email' } },
                    { [Col]: { sm: 10, _: { [Input]: { id: 'colFormLabelSm', type: 'email', size: 'sm', placeholder: 'col-form-label-sm' } } } },
                ] } },
                { [Row]: { class: 'mb-3', _: [
                    { [Label]: { for: 'colFormLabelLg', colForm: true, size: 'lg', class: 'sm:col-2', _: 'Email' } },
                    { [Col]: { sm: 10, _: { [Input]: { id: 'colFormLabelLg', type: 'email', size: 'lg', placeholder: 'col-form-label-lg' } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Label, Input} from "@xso/ui";

                function LabelSizingExample() {
                    this.view(() => [
                        { [Row]: { class: 'mb-3', _: [
                            { [Label]: { for: 'colFormLabelLg', colForm: true, size: 'lg', class: 'sm:col-2', _: 'Email' } },
                            { [Col]: { sm: 10, _: { [Input]: { id: 'colFormLabelLg', type: 'email', size: 'lg' } } } },
                        ] } },
                    ]);
                }

                export default com(LabelSizingExample);
            `
        } },
        { h3: { _: 'Column sizing' } },
        { p: { _: 'Use Col responsive props to give some columns fixed widths while the remaining columns split the rest.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'g-3', _: [
                    { [Col]: { sm: 7, _: { [Input]: { placeholder: 'City', ariaLabel: 'City' } } } },
                    { [Col]: { sm: true, _: { [Input]: { placeholder: 'State', ariaLabel: 'State' } } } },
                    { [Col]: { sm: true, _: { [Input]: { placeholder: 'Zip', ariaLabel: 'Zip' } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Input} from "@xso/ui";

                function ColumnSizingExample() {
                    this.view(() => [
                        { [Row]: { class: 'g-3', _: [
                            { [Col]: { sm: 7, _: { [Input]: { placeholder: 'City' } } } },
                            { [Col]: { sm: true, _: { [Input]: { placeholder: 'State' } } } },
                            { [Col]: { sm: true, _: { [Input]: { placeholder: 'Zip' } } } },
                        ] } },
                    ]);
                }

                export default com(ColumnSizingExample);
            `
        } },
        { h3: { _: 'Auto-sizing' } },
        { p: { _: 'Use Col auto and align-items-center so fields size to their content.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'gy-2 gx-3 align-items-center', _: [
                    { [Col]: { auto: true, _: { [Input]: { placeholder: 'Jane Doe', ariaLabel: 'Name' } } } },
                    { [Col]: { auto: true, _: { [InputGroup]: { _: [
                        { [InputGroup.Text]: { _: '@' } },
                        { [Input]: { placeholder: 'Username', ariaLabel: 'Username' } },
                    ] } } } },
                    { [Col]: { auto: true, _: { [Select]: { _: [
                        { [Select.Option]: { selected: true, _: 'Choose...' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                    ] } } } },
                    { [Col]: { auto: true, _: { [Field]: {
                        label: 'Check me out',
                        input: { [Checkbox]: {} },
                    } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Input, InputGroup, Select, Field, Checkbox} from "@xso/ui";

                function AutoSizingExample() {
                    this.view(() => [
                        { [Row]: { class: 'gy-2 gx-3 align-items-center', _: [
                            { [Col]: { auto: true, _: { [Input]: { placeholder: 'Jane Doe' } } } },
                            { [Col]: { auto: true, _: { [InputGroup]: { _: [
                                { [InputGroup.Text]: { _: '@' } },
                                { [Input]: { placeholder: 'Username' } },
                            ] } } } },
                        ] } },
                    ]);
                }

                export default com(AutoSizingExample);
            `
        } },
        { h3: { _: 'Inline forms' } },
        { p: { _: 'Use row columns and auto columns with gutter utilities to place form controls inline.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { class: 'lg:row-cols-auto g-3 align-items-center', _: [
                    { [Col]: { _: { [Input]: { placeholder: 'Name', ariaLabel: 'Name' } } } },
                    { [Col]: { _: { [Input]: { placeholder: 'Email', ariaLabel: 'Email' } } } },
                    { [Col]: { _: { [Field]: { label: 'Remember me', input: { [Checkbox]: {} } } } } },
                    { [Col]: { _: { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit' } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Row, Col, Input, Field, Checkbox, Button} from "@xso/ui";

                function InlineFormExample() {
                    this.view(() => [
                        { [Row]: { class: 'lg:row-cols-auto g-3 align-items-center', _: [
                            { [Col]: { _: { [Input]: { placeholder: 'Name' } } } },
                            { [Col]: { _: { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Submit' } } } },
                        ] } },
                    ]);
                }

                export default com(InlineFormExample);
            `
        } },
    ]);
}

export default com(FormLayoutPage);
