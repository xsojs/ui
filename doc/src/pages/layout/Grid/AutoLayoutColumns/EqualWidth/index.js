import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function EqualWidth() {
    this.view(() => [
        { h5: { _: 'Equal-width' } },
        { p: { _: 'Columns with no width props share space equally at every breakpoint. Add as many Col components as you need.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '1 of 2' } },
                                { [Col]: { class: 'border p-2', _: '2 of 2' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '1 of 3' } },
                                { [Col]: { class: 'border p-2', _: '2 of 3' } },
                                { [Col]: { class: 'border p-2', _: '3 of 3' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function GridEqualWidth() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '1 of 2' } },
                                        { [Col]: { _: '2 of 2' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '1 of 3' } },
                                        { [Col]: { _: '2 of 3' } },
                                        { [Col]: { _: '3 of 3' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(GridEqualWidth);
            `
        } },
    ]);
}

export default com(EqualWidth);
