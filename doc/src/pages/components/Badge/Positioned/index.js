import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, Button} from "@xso/ui";

function Positioned() {
    this.view(() => [
        { h3: { _: 'Positioned' } },
        { p: { _: 'Use position utilities to place Badge in the corner of a button or link. Add a visually hidden span for screen reader context.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    class: 'position-relative',
                    _: [
                        'Inbox ',
                        { [Badge]: {
                            theme: 'danger',
                            pill: true,
                            class: 'position-absolute top-0 start-100 translate-middle border border-bg',
                            _: [
                                '99+',
                                { span: { class: 'visually-hidden', _: 'unread messages' } },
                            ],
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, Button} from "@xso/ui";

                function PositionedBadgeExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            class: 'position-relative',
                            _: [
                                'Inbox ',
                                { [Badge]: {
                                    theme: 'danger',
                                    pill: true,
                                    class: 'position-absolute top-0 start-100 translate-middle border border-bg',
                                    _: [
                                        '99+',
                                        { span: { class: 'visually-hidden', _: 'unread messages' } },
                                    ],
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(PositionedBadgeExample);
            `
        } },
        { p: { _: 'For a generic indicator without a count, use a small positioned span with utility classes instead of Badge.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    class: 'position-relative',
                    _: [
                        'Profile ',
                        { span: {
                            class: 'position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-bg rounded-circle',
                            _: { span: { class: 'visually-hidden', _: 'New alerts' } },
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function IndicatorExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            class: 'position-relative',
                            _: [
                                'Profile ',
                                { span: {
                                    class: 'position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-bg rounded-circle',
                                    _: { span: { class: 'visually-hidden', _: 'New alerts' } },
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(IndicatorExample);
            `
        } },
    ]);
}

export default com(Positioned);
