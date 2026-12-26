import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function VariableWidthContent() {
    this.view(() => [
        { h5: { _: 'Variable width content' } },
        { p: { _: 'Use span: { md: "auto" } to size a column by its content from md up. Use span: { default: true, lg: 2 } for a base .col that becomes a two-column span at lg.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            justifyContent: { md: 'center' },
                            _: [
                                { [Col]: { span: { default: true, lg: 2 }, class: 'border p-2', _: '1 of 3' } },
                                { [Col]: { span: { md: 'auto' }, class: 'border p-2', _: 'Variable width content' } },
                                { [Col]: { span: { default: true, lg: 2 }, class: 'border p-2', _: '3 of 3' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '1 of 3' } },
                                { [Col]: { span: { md: 'auto' }, class: 'border p-2', _: 'Variable width content' } },
                                { [Col]: { span: { default: true, lg: 2 }, class: 'border p-2', _: '3 of 3' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function VariableWidthContent() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    justifyContent: { md: 'center' },
                                    _: [
                                        { [Col]: { span: { default: true, lg: 2 }, _: '1 of 3' } },
                                        { [Col]: { span: { md: 'auto' }, _: 'Variable width content' } },
                                        { [Col]: { span: { default: true, lg: 2 }, _: '3 of 3' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '1 of 3' } },
                                        { [Col]: { span: { md: 'auto' }, _: 'Variable width content' } },
                                        { [Col]: { span: { default: true, lg: 2 }, _: '3 of 3' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(VariableWidthContent);
            `
        } },
    ]);
}

export default com(VariableWidthContent);
