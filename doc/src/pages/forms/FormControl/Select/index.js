import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Select} from "@xso/ui";

function SelectControl() {
    this.view(() => [
        { h3: { _: 'Select' } },
        { p: { _: 'Select uses .form-control in Bootstrap 6. Use Field to pair it with a label, and pass multiple, selectSize, or disabled directly to Select.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Example select',
                    input: { [Select]: { _: [
                        { [Select.Option]: { disabled: true, selected: true, _: 'Choose one…' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                        { [Select.Option]: { value: 2, _: 'Two' } },
                        { [Select.Option]: { value: 3, _: 'Three' } },
                    ] } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Select} from "@xso/ui";

                function SelectExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Example select',
                            input: { [Select]: { _: [
                                { [Select.Option]: { disabled: true, selected: true, _: 'Choose one…' } },
                                { [Select.Option]: { value: 1, _: 'One' } },
                                { [Select.Option]: { value: 2, _: 'Two' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(SelectExample);
            `
        } },
        { p: { _: 'Pass multiple to allow multiple choices, or selectSize to show a fixed number of options.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Multiple select',
                    input: { [Select]: { multiple: true, _: [
                        { [Select.Option]: { selected: true, _: 'Open this select menu' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                        { [Select.Option]: { value: 2, _: 'Two' } },
                    ] } },
                } },
                { [Field]: {
                    label: 'Size 3 select',
                    input: { [Select]: { selectSize: 3, _: [
                        { [Select.Option]: { selected: true, _: 'Open this select menu' } },
                        { [Select.Option]: { value: 1, _: 'One' } },
                        { [Select.Option]: { value: 2, _: 'Two' } },
                        { [Select.Option]: { value: 3, _: 'Three' } },
                    ] } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Select} from "@xso/ui";

                function SelectAttributesExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Multiple select',
                            input: { [Select]: { multiple: true, _: [
                                { [Select.Option]: { value: 1, _: 'One' } },
                                { [Select.Option]: { value: 2, _: 'Two' } },
                            ] } },
                        } },
                        { [Field]: {
                            label: 'Size 3 select',
                            input: { [Select]: { selectSize: 3, _: [
                                { [Select.Option]: { value: 1, _: 'One' } },
                                { [Select.Option]: { value: 2, _: 'Two' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(SelectAttributesExample);
            `
        } },
    ]);
}

export default com(SelectControl);
