import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Placeholder, Toast} from "@xso/ui";

function Dark() {
    this.view(() => [
        { h3: { _: 'Dark toasts' } },
        { p: { _: 'Set dark to true to add data-bs-theme="dark" to the toast. Use opacity utilities or contextual classes for secondary header text and buttons.' } },
        { [ExampleBlock]: {
            example: [
                { [Toast]: {
                    dark: true,
                    show: true,
                    autohide: false,
                    _: [
                        { [Toast.Header]: { _: [
                            { [Placeholder]: { width: 20, height: 20, background: '#007aff', class: 'rounded me-2' } },
                            { strong: { class: 'me-auto', _: 'Bootstrap' } },
                            { small: { class: 'opacity-60', _: '2 seconds ago' } },
                            { [Button.Close]: { dismiss: 'toast' } },
                        ] } },
                        { [Toast.Body]: { _: [
                            'This toast is in dark mode by default.',
                            { div: { class: 'hstack gap-2 mt-2', _: [
                                { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Take action' } },
                                { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                            ] } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastDarkExample() {
                    this.view(() => [
                        { [Toast]: {
                            dark: true,
                            show: true,
                            autohide: false,
                            _: [
                                { [Toast.Header]: { _: [
                                    { [Placeholder]: {
                                        width: 20,
                                        height: 20,
                                        background: '#007aff',
                                        class: 'rounded me-2',
                                    } },
                                    { strong: { class: 'me-auto', _: 'Bootstrap' } },
                                    { small: { class: 'opacity-60', _: '2 seconds ago' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: [
                                    'This toast is in dark mode by default.',
                                    { div: { class: 'hstack gap-2 mt-2', _: [
                                        { [Button]: { mode: 'solid', theme: 'primary', size: 'sm', _: 'Take action' } },
                                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                                    ] } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastDarkExample);
            `
        } },
    ]);
}

export default com(Dark);
