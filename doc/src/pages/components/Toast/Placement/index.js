import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Toast} from "@xso/ui";
import {simpleToast} from "../helpers";

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Place toasts with positioning and flexbox utilities. Put positioning classes on Toast.Container, or use position-fixed utilities for viewport placement. Use Toast.Container to stack multiple toasts with consistent spacing.' } },
        { h4: { _: 'Using utilities' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'position-relative bg-1 p-3 rounded', style: { minHeight: '180px' }, _: [
                    { [Toast.Container]: { class: 'position-absolute top-0 end-0 p-3', _: [
                        simpleToast({ text: 'Hello, world! This is a toast message.' }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastPlacementExample() {
                    this.view(() => [
                        { div: { class: 'position-relative', _: [
                            { [Toast.Container]: { class: 'position-absolute top-0 end-0 p-3', _: [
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
                                            { small: { _: '11 mins ago' } },
                                            { [Button.Close]: { dismiss: 'toast' } },
                                        ] } },
                                        { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ToastPlacementExample);
            `
        } },
        { h4: { _: 'Flexbox alignment' } },
        { p: { _: 'Use flexbox utilities on a wrapper to align toasts horizontally and vertically. For fixed viewport placement, use classes such as position-fixed bottom-0 end-0 p-3 on Toast.Container.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex justify-content-center align-items-center w-100 bg-1 p-3 rounded', style: { minHeight: '180px' }, _: [
                    simpleToast({ text: 'Hello, world! This is a toast message.' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastFlexboxExample() {
                    this.view(() => [
                        { div: { class: 'd-flex justify-content-center align-items-center w-100', _: [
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
                                        { small: { _: '11 mins ago' } },
                                        { [Button.Close]: { dismiss: 'toast' } },
                                    ] } },
                                    { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                                ],
                            } },
                        ] } },
                    ]);
                }

                export default com(ToastFlexboxExample);
            `
        } },
        { h4: { _: 'Drawers and dialogs' } },
        { p: { _: 'Drawers and dialogs render in the browser’s top layer. Put the toast container and its toasts inside the open drawer or dialog when displaying them together. Increasing the toast z-index cannot bring a page-level toast above the top layer.' } },
    ]);
}

export default com(Placement);
