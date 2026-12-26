import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function Nesting() {
    this.view(() => [
        { h3: { _: 'Nesting' } },
        { p: { _: 'Place a new Row inside a Col to nest columns. Use responsive props on both outer and inner Col components so the layout adapts together.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { sm: 3, class: 'border p-2', _: 'Level 1: .sm:col-3' } },
                            { [Col]: {
                                sm: 9,
                                class: 'border p-2',
                                _: { [Row]: {
                                    class: 'border',
                                    _: [
                                        { [Col]: { span: 8, sm: 6, class: 'border p-2', _: 'Level 2: .col-8 .sm:col-6' } },
                                        { [Col]: { span: 4, sm: 6, class: 'border p-2', _: 'Level 2: .col-4 .sm:col-6' } },
                                    ],
                                } },
                            } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function Nesting() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { sm: 3, _: 'Level 1: .sm:col-3' } },
                                    { [Col]: {
                                        sm: 9,
                                        _: { [Row]: {
                                            _: [
                                                { [Col]: { span: 8, sm: 6, _: 'Level 2: .col-8 .sm:col-6' } },
                                                { [Col]: { span: 4, sm: 6, _: 'Level 2: .col-4 .sm:col-6' } },
                                            ],
                                        } },
                                    } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(Nesting);
            `
        } },
    ]);
}

export default com(Nesting);
