import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function ColumnBreaks() {
    this.view(() => [
        { h4: { _: 'Column breaks' } },
        { p: { _: 'Add a full-width .w-100 element inside a Row to force the following columns onto a new line. Use responsive display utilities such as .d-none .md:d-block to break only from a breakpoint up.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { span: 6, sm: 3, class: 'border p-2', _: '.col-6 .sm:col-3' } },
                            { [Col]: { span: 6, sm: 3, class: 'border p-2', _: '.col-6 .sm:col-3' } },
                            { div: { class: 'w-100' } },
                            { [Col]: { span: 6, sm: 3, class: 'border p-2', _: '.col-6 .sm:col-3' } },
                            { [Col]: { span: 6, sm: 3, class: 'border p-2', _: '.col-6 .sm:col-3' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function ColumnBreaks() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { span: 6, sm: 3, _: '.col-6 .sm:col-3' } },
                                    { [Col]: { span: 6, sm: 3, _: '.col-6 .sm:col-3' } },
                                    { div: { class: 'w-100' } },
                                    { [Col]: { span: 6, sm: 3, _: '.col-6 .sm:col-3' } },
                                    { [Col]: { span: 6, sm: 3, _: '.col-6 .sm:col-3' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(ColumnBreaks);
            `
        } },
        { p: { _: 'A full-width break occupies its own flex line. Use separate Rows when you need one vertical gutter between groups.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { span: 6, sm: 4, class: 'border p-2', _: '.col-6 .sm:col-4' } },
                            { [Col]: { span: 6, sm: 4, class: 'border p-2', _: '.col-6 .sm:col-4' } },
                            { div: { class: 'w-100 d-none md:d-block' } },
                            { [Col]: { span: 6, sm: 4, class: 'border p-2', _: '.col-6 .sm:col-4' } },
                            { [Col]: { span: 6, sm: 4, class: 'border p-2', _: '.col-6 .sm:col-4' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function ColumnBreaks() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { span: 6, sm: 4, _: '.col-6 .sm:col-4' } },
                                    { [Col]: { span: 6, sm: 4, _: '.col-6 .sm:col-4' } },
                                    { div: { class: 'w-100 d-none md:d-block' } },
                                    { [Col]: { span: 6, sm: 4, _: '.col-6 .sm:col-4' } },
                                    { [Col]: { span: 6, sm: 4, _: '.col-6 .sm:col-4' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(ColumnBreaks);
            `
        } },
    ]);
}

export default com(ColumnBreaks);
