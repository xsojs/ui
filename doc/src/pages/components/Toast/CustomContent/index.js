import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Toast} from "@xso/ui";

function CustomContent() {
    this.view(() => [
        { h3: { _: 'Custom content' } },
        { p: { _: 'Remove or customize Toast.Header and Toast.Body, or add your own markup. Use flexbox utilities to arrange the body and close button.' } },
        { h4: { _: 'Simple toast' } },
        { [ExampleBlock]: {
            example: [
                { [Toast]: {
                    show: true,
                    autohide: false,
                    _: [
                        { div: { class: 'd-flex justify-content-between', _: [
                            { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                            { [Button.Close]: { dismiss: 'toast', class: 'me-3 m-auto' } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toast} from "@xso/ui";

                function ToastSimpleCustomExample() {
                    this.view(() => [
                        { [Toast]: {
                            show: true,
                            autohide: false,
                            _: [
                                { div: { class: 'd-flex justify-content-between', _: [
                                    { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                                    { [Button.Close]: { dismiss: 'toast', class: 'me-3 m-auto' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastSimpleCustomExample);
            `
        } },
        { h4: { _: 'Additional controls' } },
        { [ExampleBlock]: {
            example: [
                { [Toast]: {
                    show: true,
                    autohide: false,
                    _: [
                        { [Toast.Body]: { _: [
                            'This is a custom toast message with additional content like a horizontal rule and buttons.',
                            { hr: { class: 'my-3' } },
                            { div: { class: 'hstack gap-2', _: [
                                { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Take action' } },
                                { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                            ] } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toast} from "@xso/ui";

                function ToastAdditionalContentExample() {
                    this.view(() => [
                        { [Toast]: {
                            show: true,
                            autohide: false,
                            _: [
                                { [Toast.Body]: { _: [
                                    'This is a custom toast message with additional content like a horizontal rule and buttons.',
                                    { hr: { class: 'my-3' } },
                                    { div: { class: 'hstack gap-2', _: [
                                        { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Take action' } },
                                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                                    ] } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastAdditionalContentExample);
            `
        } },
    ]);
}

export default com(CustomContent);
