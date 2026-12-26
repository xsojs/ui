import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function AllBreakpoints() {
    this.view(() => [
        { h5: { _: 'All breakpoints' } },
        { p: { _: 'Use Col without width props for equal widths at every breakpoint, or set span to a number for a fixed width at every breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '.col' } },
                                { [Col]: { class: 'border p-2', _: '.col' } },
                                { [Col]: { class: 'border p-2', _: '.col' } },
                                { [Col]: { class: 'border p-2', _: '.col' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { span: 8, class: 'border p-2', _: '.col-8' } },
                                { [Col]: { span: 4, class: 'border p-2', _: '.col-4' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function AllBreakpoints() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '.col' } },
                                        { [Col]: { _: '.col' } },
                                        { [Col]: { _: '.col' } },
                                        { [Col]: { _: '.col' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { span: 8, _: '.col-8' } },
                                        { [Col]: { span: 4, _: '.col-4' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(AllBreakpoints);
            `
        } },
    ]);
}

export default com(AllBreakpoints);
