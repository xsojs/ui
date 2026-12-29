import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Toast} from "@xso/ui";
import {simpleToast} from "../helpers";

function Stacking() {
    this.view(() => [
        { h3: { _: 'Stacking' } },
        { p: { _: 'Wrap toasts in Toast.Container to stack them vertically with spacing. Use position-static inside a relative example container, or use fixed and flexbox utilities for viewport placement.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-1 p-3 rounded', _: [
                    { [Toast.Container]: { class: 'position-static', _: [
                        simpleToast({ time: 'just now', smallClass: 'fg-2', text: 'See? Just like this.' }),
                        simpleToast({ time: '2 seconds ago', smallClass: 'fg-2', text: 'Heads up, toasts will stack automatically' }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastStackingExample() {
                    this.view(() => [
                        { [Toast.Container]: { class: 'position-static', _: [
                            { [Toast]: {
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
                                        { small: { class: 'fg-2', _: 'just now' } },
                                        { [Button.Close]: { dismiss: 'toast' } },
                                    ] } },
                                    { [Toast.Body]: { _: 'See? Just like this.' } },
                                ],
                            } },
                            { [Toast]: {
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
                                        { small: { class: 'fg-2', _: '2 seconds ago' } },
                                        { [Button.Close]: { dismiss: 'toast' } },
                                    ] } },
                                    { [Toast.Body]: { _: 'Heads up, toasts will stack automatically' } },
                                ],
                            } },
                        ] } },
                    ]);
                }

                export default com(ToastStackingExample);
            `
        } },
    ]);
}

export default com(Stacking);
