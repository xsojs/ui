import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function MixAndMatch() {
    this.view(() => [
        { h5: { _: 'Mix and match' } },
        { p: { _: 'Combine base span values with responsive props to control how columns stack and resize at each breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 8, class: 'border p-2', _: '.md:col-8' } },
                                { [Col]: { span: 6, md: 4, class: 'border p-2', _: '.col-6 .md:col-4' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { span: 6, md: 4, class: 'border p-2', _: '.col-6 .md:col-4' } },
                                { [Col]: { span: { default: 6, md: 4 }, class: 'border p-2', _: '.col-6 .md:col-4' } },
                                { [Col]: { span: { default: 6, md: 4 }, class: 'border p-2', _: '.col-6 .md:col-4' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { span: 6, class: 'border p-2', _: '.col-6' } },
                                { [Col]: { span: 6, class: 'border p-2', _: '.col-6' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function MixAndMatch() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 8, _: '.md:col-8' } },
                                        { [Col]: { span: 6, md: 4, _: '.col-6 .md:col-4' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { span: 6, md: 4, _: '.col-6 .md:col-4' } },
                                        { [Col]: { span: { default: 6, md: 4 }, _: '.col-6 .md:col-4' } },
                                        { [Col]: { span: { default: 6, md: 4 }, _: '.col-6 .md:col-4' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { span: 6, _: '.col-6' } },
                                        { [Col]: { span: 6, _: '.col-6' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(MixAndMatch);
            `
        } },
    ]);
}

export default com(MixAndMatch);
