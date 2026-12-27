import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Input} from "@xso/ui";

function Types() {
    this.view(() => [
        { h3: { _: 'Types' } },
        { h4: { _: 'Date & Time' } },
        { p: { _: 'Date and time inputs use .form-control without extra classes.' } },
        { [ExampleBlock]: {
            example: [
                { [Input]: { type: 'datetime-local', ariaLabel: 'Date and time picker', value: '2026-02-24T13:00' } },
                { [Input]: { type: 'date', ariaLabel: 'Date picker', value: '2026-02-24' } },
                { [Input]: { type: 'time', ariaLabel: 'Time picker', value: '13:00' } },
                { [Input]: { type: 'month', ariaLabel: 'Month picker', value: '2026-02' } },
                { [Input]: { type: 'week', ariaLabel: 'Week picker', value: '2026-W09' } },
            ],
            code: `
                import com from "@xso/com";

                import {Input} from "@xso/ui";

                function DateTypesExample() {
                    this.view(() => [
                        { [Input]: { type: 'datetime-local', ariaLabel: 'Date and time picker' } },
                        { [Input]: { type: 'date', ariaLabel: 'Date picker' } },
                        { [Input]: { type: 'time', ariaLabel: 'Time picker' } },
                    ]);
                }

                export default com(DateTypesExample);
            `
        } },
        { h4: { _: 'Color' } },
        { p: { _: 'Set type to color. Input adds .form-control-color automatically, and supports size.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Color picker',
                    input: { [Input]: { type: 'color', value: '#631aff' } },
                } },
                { [Field]: {
                    label: 'Large color picker',
                    input: { [Input]: { type: 'color', size: 'lg', value: '#631aff' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function ColorExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Color picker',
                            input: { [Input]: { type: 'color', value: '#631aff' } },
                        } },
                    ]);
                }

                export default com(ColorExample);
            `
        } },
        { h4: { _: 'Datalists' } },
        { p: { _: 'Use the list attribute to connect an Input to a datalist. Set caret to add a form-control-caret indicator.' } },
        { [ExampleBlock]: {
            example: [
                { div: { _: [
                    { [Field]: {
                        label: 'Datalist example',
                        input: { [Input]: { id: 'exampleDataList', list: 'datalistOptions', caret: true, placeholder: 'Type to search...' } },
                    } },
                    { datalist: { id: 'datalistOptions', _: [
                        { option: { value: 'San Francisco' } },
                        { option: { value: 'New York' } },
                        { option: { value: 'Seattle' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function DatalistExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Datalist example',
                            input: { [Input]: { list: 'datalistOptions', caret: true } },
                        } },
                        { datalist: { id: 'datalistOptions', _: [
                            { option: { value: 'San Francisco' } },
                            { option: { value: 'New York' } },
                        ] } },
                    ]);
                }

                export default com(DatalistExample);
            `
        } },
        { h4: { _: 'File' } },
        { p: { _: 'File inputs use .form-control. Set multiple, disabled, or size as needed.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: { label: 'Default file input example', input: { [Input]: { type: 'file' } } } },
                { [Field]: { label: 'Multiple files input example', input: { [Input]: { type: 'file', multiple: true } } } },
                { [Field]: { label: 'Disabled file input example', input: { [Input]: { type: 'file', disabled: true } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function FileExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Default file input example',
                            input: { [Input]: { type: 'file' } },
                        } },
                    ]);
                }

                export default com(FileExample);
            `
        } },
        { h4: { _: 'Ghost' } },
        { p: { _: 'Set ghost to render .form-ghost inside a custom wrapper.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Search',
                    input: { div: { class: 'd-flex align-items-center gap-3 p-3 border rounded-3', _: {
                        [Input]: { ghost: true, type: 'search', placeholder: 'Search docs' },
                    } } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Input} from "@xso/ui";

                function GhostExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Search',
                            input: { div: { class: 'd-flex align-items-center gap-3 p-3 border rounded-3', _: {
                                [Input]: { ghost: true, type: 'search', placeholder: 'Search docs' },
                            } } },
                        } },
                    ]);
                }

                export default com(GhostExample);
            `
        } },
    ]);
}

export default com(Types);
