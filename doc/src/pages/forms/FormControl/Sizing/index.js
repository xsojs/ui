import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Input} from "@xso/ui";

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'Set size to sm or lg on Input and Select to apply form-control-sm or form-control-lg.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Small input',
                    input: { [Input]: { size: 'sm', placeholder: 'Small input' } },
                } },
                { [Field]: {
                    label: 'Default input',
                    input: { [Input]: { placeholder: 'Default input' } },
                } },
                { [Field]: {
                    label: 'Large input',
                    input: { [Input]: { size: 'lg', placeholder: 'Large input' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function SizingExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Small input',
                            input: { [Input]: { size: 'sm', placeholder: 'Small input' } },
                        } },
                        { [Field]: {
                            label: 'Default input',
                            input: { [Input]: { placeholder: 'Default input' } },
                        } },
                        { [Field]: {
                            label: 'Large input',
                            input: { [Input]: { size: 'lg', placeholder: 'Large input' } },
                        } },
                    ]);
                }

                export default com(SizingExample);
            `
        } },
    ]);
}

export default com(Sizing);
