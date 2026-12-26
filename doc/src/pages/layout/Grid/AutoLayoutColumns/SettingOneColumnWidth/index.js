import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function SettingOneColumnWidth() {
    this.view(() => [
        { h5: { _: 'Setting one column width' } },
        { p: { _: 'Set span on one Col and leave its siblings without width props. The siblings automatically resize around it.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: [
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '1 of 3' } },
                                { [Col]: { span: 6, class: 'border p-2', _: '2 of 3 (wider)' } },
                                { [Col]: { class: 'border p-2', _: '3 of 3' } },
                            ],
                        } },
                        { [Row]: {
                            class: 'border',
                            _: [
                                { [Col]: { class: 'border p-2', _: '1 of 3' } },
                                { [Col]: { span: 5, class: 'border p-2', _: '2 of 3 (wider)' } },
                                { [Col]: { class: 'border p-2', _: '3 of 3' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function SettingOneColumnWidth() {
                    this.view(() => [
                        { [Container]: {
                            _: [
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '1 of 3' } },
                                        { [Col]: { span: 6, _: '2 of 3 (wider)' } },
                                        { [Col]: { _: '3 of 3' } },
                                    ],
                                } },
                                { [Row]: {
                                    _: [
                                        { [Col]: { _: '1 of 3' } },
                                        { [Col]: { span: 5, _: '2 of 3 (wider)' } },
                                        { [Col]: { _: '3 of 3' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(SettingOneColumnWidth);
            `
        } },
    ]);
}

export default com(SettingOneColumnWidth);
