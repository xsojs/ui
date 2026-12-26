import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function ColumnWrapping() {
    this.view(() => [
        { h4: { _: 'Column wrapping' } },
        { p: { _: 'Columns wrap to a new line when their spans exceed twelve columns in a Row.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        class: 'border',
                        _: [
                            { [Col]: { span: 9, class: 'border p-2', _: '.col-9' } },
                            { [Col]: { span: 4, class: 'border p-2', _: [
                                '.col-4',
                                { br: {} },
                                'Since 9 + 4 = 13 > 12, this 4-column-wide div gets wrapped onto a new line as one contiguous unit.',
                            ] } },
                            { [Col]: { span: 6, class: 'border p-2', _: [
                                '.col-6',
                                { br: {} },
                                'Subsequent columns continue along the new line.',
                            ] } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function ColumnWrapping() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: {
                                _: [
                                    { [Col]: { span: 9, _: '.col-9' } },
                                    { [Col]: { span: 4, _: '.col-4 - wraps to a new line' } },
                                    { [Col]: { span: 6, _: '.col-6 - continues on the new line' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(ColumnWrapping);
            `
        } },
    ]);
}

export default com(ColumnWrapping);
