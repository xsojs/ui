import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function Reordering() {
    this.view(() => [
        { h3: { _: 'Reordering' } },
        { p: { _: 'Use order and offset props on Col to change visual order and horizontal position. Values can be scalar or responsive objects.' } },
        { h4: { _: 'Order classes' } },
        { p: { _: 'Set order to a number from 1 to 5, first, last, or a responsive object. Order changes visual order without changing DOM order.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { class: 'border p-2', _: 'First in DOM, no order applied' } },
                            { [Col]: { order: 5, class: 'border p-2', _: 'Second in DOM, with a larger order' } },
                            { [Col]: { order: 1, class: 'border p-2', _: 'Third in DOM, with an order of 1' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function OrderExample() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { _: 'First in DOM, no order applied' } },
                                    { [Col]: { order: 5, _: 'Second in DOM, with a larger order' } },
                                    { [Col]: { order: 1, _: 'Third in DOM, with an order of 1' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(OrderExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { order: 'last', class: 'border p-2', _: 'First in DOM, ordered last' } },
                            { [Col]: { class: 'border p-2', _: 'Second in DOM, unordered' } },
                            { [Col]: { order: 'first', class: 'border p-2', _: 'Third in DOM, ordered first' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function OrderExample() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { order: 'last', _: 'First in DOM, ordered last' } },
                                    { [Col]: { _: 'Second in DOM, unordered' } },
                                    { [Col]: { order: 'first', _: 'Third in DOM, ordered first' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(OrderExample);
            `
        } },
        { p: { _: 'Pass a responsive object such as order: { md: "first", lg: 2 } to change order at specific breakpoints.' } },
        { h4: { _: 'Offsetting columns' } },
        { p: { _: 'Offset columns with the offset prop or with margin utilities. Use offset for fixed column-width offsets and margin props for flexible spacing.' } },
        { h5: { _: 'Offset classes' } },
        { p: { _: 'Set offset to a number or responsive object. Use 0 to reset an offset at a breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 4, class: 'border p-2', _: '.md:col-4' } },
                                { [Col]: { md: 4, offset: { md: 4 }, class: 'border p-2', _: '.md:col-4 .md:offset-4' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 3, offset: { md: 3 }, class: 'border p-2', _: '.md:col-3 .md:offset-3' } },
                                { [Col]: { md: 3, offset: { md: 3 }, class: 'border p-2', _: '.md:col-3 .md:offset-3' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 6, offset: { md: 3 }, class: 'border p-2', _: '.md:col-6 .md:offset-3' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function OffsetExample() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 4, _: '.md:col-4' } },
                                        { [Col]: { md: 4, offset: { md: 4 }, _: '.md:col-4 .md:offset-4' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 3, offset: { md: 3 }, _: '.md:col-3 .md:offset-3' } },
                                        { [Col]: { md: 3, offset: { md: 3 }, _: '.md:col-3 .md:offset-3' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 6, offset: { md: 3 }, _: '.md:col-6 .md:offset-3' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(OffsetExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { sm: 5, md: 6, class: 'border p-2', _: '.sm:col-5 .md:col-6' } },
                                { [Col]: { sm: 5, md: 6, offset: { sm: 2, md: 0 }, class: 'border p-2', _: '.sm:col-5 .sm:offset-2 .md:col-6 .md:offset-0' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { sm: 6, md: 5, lg: 6, class: 'border p-2', _: '.sm:col-6 .md:col-5 .lg:col-6' } },
                                { [Col]: { sm: 6, md: 5, lg: 6, offset: { md: 2, lg: 0 }, class: 'border p-2', _: '.sm:col-6 .md:col-5 .md:offset-2 .lg:col-6 .lg:offset-0' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function OffsetResetExample() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { sm: 5, md: 6, _: '.sm:col-5 .md:col-6' } },
                                        { [Col]: { sm: 5, md: 6, offset: { sm: 2, md: 0 }, _: '.sm:col-5 .sm:offset-2 .md:col-6 .md:offset-0' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { sm: 6, md: 5, lg: 6, _: '.sm:col-6 .md:col-5 .lg:col-6' } },
                                        { [Col]: { sm: 6, md: 5, lg: 6, offset: { md: 2, lg: 0 }, _: '.sm:col-6 .md:col-5 .md:offset-2 .lg:col-6 .lg:offset-0' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(OffsetResetExample);
            `
        } },
        { h5: { _: 'Margin utilities' } },
        { p: { _: 'Use marginLeftAuto or marginStartAuto for .ms-auto, and marginRightAuto or marginEndAuto for .me-auto. Pass true or a responsive object.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 4, class: 'border p-2', _: '.md:col-4' } },
                                { [Col]: { md: 4, marginLeftAuto: true, class: 'border p-2', _: '.md:col-4 .ms-auto' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { md: 3, marginStartAuto: { md: true }, class: 'border p-2', _: '.md:col-3 .md:ms-auto' } },
                                { [Col]: { md: 3, marginStartAuto: { md: true }, class: 'border p-2', _: '.md:col-3 .md:ms-auto' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { auto: true, marginEndAuto: true, class: 'border p-2', _: '.col-auto .me-auto' } },
                                { [Col]: { auto: true, class: 'border p-2', _: '.col-auto' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function MarginExample() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 4, _: '.md:col-4' } },
                                        { [Col]: { md: 4, marginLeftAuto: true, _: '.md:col-4 .ms-auto' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { md: 3, marginStartAuto: { md: true }, _: '.md:col-3 .md:ms-auto' } },
                                        { [Col]: { md: 3, marginStartAuto: { md: true }, _: '.md:col-3 .md:ms-auto' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { auto: true, marginEndAuto: true, _: '.col-auto .me-auto' } },
                                        { [Col]: { auto: true, _: '.col-auto' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(MarginExample);
            `
        } },
    ]);
}

export default com(Reordering);
