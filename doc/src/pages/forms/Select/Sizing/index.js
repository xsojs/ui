import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Select} from "@xso/ui";

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'Set size to sm or lg on Select to apply form-control-sm or form-control-lg.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Small select', input: { [Select]: { size: 'sm', _: [
                    { [Select.Option]: { _: 'Open this select menu' } },
                ] } } } },
                { [Field]: { label: 'Default select', input: { [Select]: { _: [
                    { [Select.Option]: { _: 'Open this select menu' } },
                ] } } } },
                { [Field]: { label: 'Large select', input: { [Select]: { size: 'lg', _: [
                    { [Select.Option]: { _: 'Open this select menu' } },
                ] } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Select} from "@xso/ui";

                function SelectSizingExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Small select',
                            input: { [Select]: { size: 'sm', _: [
                                { [Select.Option]: { _: 'Open this select menu' } },
                            ] } },
                        } },
                        { [Field]: {
                            label: 'Large select',
                            input: { [Select]: { size: 'lg', _: [
                                { [Select.Option]: { _: 'Open this select menu' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(SelectSizingExample);
            `
        } },
    ]);
}

export default com(Sizing);
