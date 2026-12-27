import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Select} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Wrap Select in Field to pair it with a label. Pass multiple or selectSize for multi-select and list sizes.' } },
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
                { [Field]: {
                    label: 'Multiple select',
                    input: { [Select]: { multiple: true, _: [
                        { [Select.Option]: { value: 1, _: 'One' } },
                        { [Select.Option]: { value: 2, _: 'Two' } },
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
                                { [Select.Option]: { value: 1, _: 'One' } },
                                { [Select.Option]: { value: 2, _: 'Two' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(SelectExample);
            `
        } },
    ]);
}

export default com(Example);
