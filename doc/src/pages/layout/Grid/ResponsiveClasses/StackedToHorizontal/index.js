import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function StackedToHorizontal() {
    this.view(() => [
        { h5: { _: 'Stacked to horizontal' } },
        { p: { _: 'Set sm to a number for a width that applies from the sm breakpoint up, or to true for equal-width columns from sm up. Columns without base widths stack on mobile.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { sm: 8, class: 'border p-2', _: 'sm:col-8' } },
                                { [Col]: { sm: 4, class: 'border p-2', _: 'sm:col-4' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { sm: true, class: 'border p-2', _: 'sm:col' } },
                                { [Col]: { sm: true, class: 'border p-2', _: 'sm:col' } },
                                { [Col]: { sm: true, class: 'border p-2', _: 'sm:col' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function StackedToHorizontal() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { sm: 8, _: 'sm:col-8' } },
                                        { [Col]: { sm: 4, _: 'sm:col-4' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { sm: true, _: 'sm:col' } },
                                        { [Col]: { sm: true, _: 'sm:col' } },
                                        { [Col]: { sm: true, _: 'sm:col' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(StackedToHorizontal);
            `
        } },
    ]);
}

export default com(StackedToHorizontal);
